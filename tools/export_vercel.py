#!/usr/bin/env python3
"""Assemble a Vercel deployment folder for the EXISTING project (loose-change-depot-play). Does not deploy anything.

    python3 tools/export_vercel.py ~/lcd-vercel-release-YYYYMMDD     (folder must be new/empty)

Layout:  api/index.js (the only entry point) + vercel.json (rewrite everything to it)
         static/   private shared build (export_web.py --shared) - read by the function, never served directly
         server/   app.js + lib + migrations         src/assets/bay-imagery, docs/store-directory/ID-INDEX.md
         public/   robots.txt only (the only files Vercel serves without the function)
Fails if any file the function must return is over Vercel's 4.5 MB response limit.
"""
from __future__ import annotations

import hashlib
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from dev_server import BASELINE  # noqa: E402

LIMIT = 4_400_000
RELEASE_INPUTS = (
    "src", "server", "deploy/vercel", "dev_server.py",
    "tools/export_vercel.py", "tools/export_web.py", "tools/check_release_boundary.py",
    "tools/verify_release_manifest.py", "tools/world_compile.js", "tools/world_extract_m0.js",
    "world", "docs/store-directory/ID-INDEX.md",
)
TREE_SHA256_ALGORITHM = "SHA-256 over records sorted by relative-path UTF-8 bytes: relative-path + NUL + per-file-SHA-256 + LF"


def require_committed_release_inputs() -> tuple[str, str]:
    changed = subprocess.run(
        ["git", "-C", str(ROOT), "diff", "--name-only", "HEAD", "--", *RELEASE_INPUTS],
        check=True, capture_output=True, text=True,
    ).stdout.splitlines()
    if changed:
        names = "\n".join(f"  {name}" for name in changed)
        raise SystemExit("Refusing release: commit these deployment inputs first:\n" + names)
    commit = subprocess.run(
        ["git", "-C", str(ROOT), "rev-parse", "HEAD"], check=True, capture_output=True, text=True
    ).stdout.strip()
    branch = subprocess.run(
        ["git", "-C", str(ROOT), "branch", "--show-current"], check=True, capture_output=True, text=True
    ).stdout.strip()
    return commit, branch


def write_release_manifest(out: Path, commit: str, branch: str) -> Path:
    files = sorted(
        (path for path in out.rglob("*") if path.is_file()),
        key=lambda path: path.relative_to(out).as_posix().encode("utf-8"),
    )
    records = []
    tree_records = []
    total = 0
    maximum = 0
    for path in files:
        relative = path.relative_to(out).as_posix()
        data = path.read_bytes()
        digest = hashlib.sha256(data).hexdigest()
        records.append({"path": relative, "bytes": len(data), "sha256": digest})
        tree_records.append(relative + "\0" + digest + "\n")
        total += len(data)
        maximum = max(maximum, len(data))
    tree_sha256 = hashlib.sha256("".join(tree_records).encode("utf-8")).hexdigest()
    try:
        baseline_sha256 = hashlib.sha256(BASELINE.read_bytes()).hexdigest()
    except OSError as error:
        raise SystemExit(f"Refusing release: local build input is unavailable ({BASELINE.name}): {error}") from error
    manifest = {
        "artifact": out.name,
        "absolute_path": str(out.resolve()),
        "generated_from_commit": commit,
        "branch": branch,
        "release_inputs_clean": True,
        "deployed": False,
        "boundary_check": "passed",
        "external_build_inputs": [{"path": "~/Downloads/" + BASELINE.name, "sha256": baseline_sha256}],
        "file_count": len(records),
        "total_bytes": total,
        "total_megabytes_decimal": round(total / 1_000_000, 3),
        "maximum_file_bytes": maximum,
        "tree_sha256": tree_sha256,
        "tree_sha256_algorithm": TREE_SHA256_ALGORITHM,
        "files": records,
    }
    manifest_path = out.with_name(out.name + ".manifest.json")
    if manifest_path.exists():
        raise SystemExit(f"Refusing to overwrite existing release manifest: {manifest_path}")
    manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    return manifest_path


def copy_reviewed_tree(source: Path, destination: Path) -> None:
    """Copy only unchanged Git-tracked files from a source tree used by the release."""
    relative = source.relative_to(ROOT).as_posix()
    listing = subprocess.run(
        ["git", "-C", str(ROOT), "ls-tree", "-r", "--name-only", "HEAD", "--", relative],
        check=True, capture_output=True, text=True,
    ).stdout
    tracked = sorted(line for line in listing.splitlines() if line)
    candidates = list(source.rglob("*"))
    if source.is_symlink() or any(path.is_symlink() for path in candidates):
        raise SystemExit(f"Refusing release: {relative} contains a symlink.")
    actual = sorted(path.relative_to(ROOT).as_posix() for path in candidates if path.is_file())
    if actual != tracked:
        raise SystemExit(f"Refusing release: {relative} contains missing or untracked files.")
    changed = subprocess.run(
        ["git", "-C", str(ROOT), "diff", "--quiet", "HEAD", "--", relative], check=False
    ).returncode
    if changed:
        raise SystemExit(f"Refusing release: {relative} differs from the reviewed Git commit.")
    destination.mkdir(parents=True, exist_ok=True)
    for repo_path in tracked:
        target = destination / Path(repo_path).relative_to(relative)
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ROOT / repo_path, target)


def copy_reviewed_file(relative: str, out: Path) -> None:
    """Copy one committed runtime dependency without sweeping neighboring source files into the artifact."""
    source = ROOT / relative
    tracked = subprocess.run(
        ["git", "-C", str(ROOT), "ls-tree", "-r", "--name-only", "HEAD", "--", relative],
        check=True, capture_output=True, text=True,
    ).stdout.splitlines()
    if tracked != [relative] or source.is_symlink() or not source.is_file():
        raise SystemExit(f"Refusing release: required runtime file is missing or not committed: {relative}")
    changed = subprocess.run(
        ["git", "-C", str(ROOT), "diff", "--quiet", "HEAD", "--", relative], check=False
    ).returncode
    if changed:
        raise SystemExit(f"Refusing release: {relative} differs from the reviewed Git commit.")
    target = out / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(source, target)


def copy_reviewed_builtin_assets(out: Path) -> None:
    """Copy only unchanged, Git-tracked built-in art; never sweep local image files into a release."""
    source = ROOT / "src" / "assets" / "bay-imagery"
    if source.is_symlink():
        raise SystemExit("Refusing release: built-in bay imagery directory is a symlink.")
    listing = subprocess.run(
        ["git", "-C", str(ROOT), "ls-tree", "-r", "--name-only", "HEAD", "--", "src/assets/bay-imagery"],
        check=True, capture_output=True, text=True,
    ).stdout
    tracked = sorted(line for line in listing.splitlines() if line)
    candidates = list(source.rglob("*"))
    if any(path.is_symlink() for path in candidates):
        raise SystemExit("Refusing release: built-in bay imagery contains a symlink.")
    actual = sorted(path.relative_to(ROOT).as_posix() for path in candidates if path.is_file())
    if actual != tracked:
        raise SystemExit("Refusing release: built-in bay imagery contains missing or untracked files.")
    changed = subprocess.run(
        ["git", "-C", str(ROOT), "diff", "--quiet", "HEAD", "--", "src/assets/bay-imagery"],
        check=False,
    ).returncode
    if changed:
        raise SystemExit("Refusing release: built-in bay imagery differs from the reviewed Git commit.")
    target = out / "src" / "assets" / "bay-imagery"
    publish = [
        relative for relative in tracked
        if Path(relative).name not in ("SOURCES.md", "bay-prompts.json") and not Path(relative).name.startswith("manifest.backup-")
    ]
    for relative in publish:
        destination = target / Path(relative).relative_to("src/assets/bay-imagery")
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ROOT / relative, destination)


def main() -> None:
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    commit, branch = require_committed_release_inputs()
    out = Path(sys.argv[1]).expanduser().resolve()
    if out == ROOT or ROOT in out.parents:
        raise SystemExit("Release output must be outside the source checkout.")
    if out.exists() and any(out.iterdir()):
        raise SystemExit(f"Refusing to overwrite non-empty folder: {out}")
    out.mkdir(parents=True, exist_ok=True)
    subprocess.run([sys.executable, str(ROOT / "tools" / "export_web.py"), "--shared", str(out / "static")], check=True)
    (out / "static" / "README.md").unlink(missing_ok=True)
    srv = out / "server"
    srv.mkdir()
    for name in ("app.js", "migrate.js", "setup-owner.js", "package.json", "package-lock.json"):
        shutil.copy2(ROOT / "server" / name, srv / name)
    copy_reviewed_tree(ROOT / "server" / "lib", srv / "lib")
    copy_reviewed_tree(ROOT / "server" / "migrations", srv / "migrations")
    copy_reviewed_builtin_assets(out)
    # server/app.js loads this at request time when publishing world layout edits.
    copy_reviewed_file("src/world-doc.js", out)
    (out / "docs" / "store-directory").mkdir(parents=True)
    shutil.copy2(ROOT / "docs" / "store-directory" / "ID-INDEX.md", out / "docs" / "store-directory" / "ID-INDEX.md")
    tpl = ROOT / "deploy" / "vercel"
    (out / "api").mkdir()
    shutil.copy2(tpl / "api" / "index.js", out / "api" / "index.js")
    shutil.copy2(tpl / "vercel.json", out / "vercel.json")
    (out / "public").mkdir()
    shutil.copy2(tpl / "robots.txt", out / "public" / "robots.txt")
    pkg = json.loads((ROOT / "server" / "package.json").read_text())
    root_pkg = {"name": "loose-change-depot-play", "private": True, "engines": {"node": ">=20"},
                "dependencies": pkg["dependencies"], "overrides": pkg.get("overrides", {})}
    (out / "package.json").write_text(json.dumps(root_pkg, indent=2) + "\n")
    lock_path = tpl / "package-lock.json"
    lock = json.loads(lock_path.read_text())
    locked_root = lock.get("packages", {}).get("")
    if (lock.get("lockfileVersion") != 3 or not isinstance(locked_root, dict)
            or locked_root.get("name") != root_pkg["name"]
            or locked_root.get("dependencies") != root_pkg["dependencies"]
            or locked_root.get("engines") != root_pkg["engines"]
            or locked_root.get("devDependencies")):
        raise SystemExit("Refusing release: Vercel root package lock is stale or includes development dependencies.")
    shutil.copy2(lock_path, out / "package-lock.json")
    (out / ".vercelignore").write_text(
        ".env\n.env.*\n**/.env*\n**/*.env\n**/*.env.*\n.git\n.vercel\nnode_modules\n"
        "server/data\n**/local-store-mirror\n**/local-store-mirror/**\n**/blob-backup-*\n**/work\n**/output\n**/screens\n"
        "**/web-release-*\n**/manifest.backup-*\n**/SOURCES.md\n**/*.sparsebundle\n**/*.dump\n**/*.dump.gz\n**/*.sqlite\n**/*.sqlite-*\n"
        "**/preview-import-plan.json\n**/*.backup\n"
    )
    subprocess.run([sys.executable, str(ROOT / "tools" / "check_release_boundary.py"), str(out)], check=True)
    big = [p for p in out.rglob("*") if p.is_file() and p.stat().st_size > LIMIT]
    if big:
        raise SystemExit("Over the 4.5 MB function response limit:\n" + "\n".join(f"  {p.relative_to(out)} {p.stat().st_size:,}" for p in big))
    size = sum(p.stat().st_size for p in out.rglob("*") if p.is_file())
    manifest = write_release_manifest(out, commit, branch)
    print(
        f"Vercel folder ready: {out}  ({size / 1e6:.1f} MB). Not deployed.\n"
        f"Release manifest: {manifest}\n"
        f"Verify with: python3 tools/verify_release_manifest.py {out} {manifest}"
    )


if __name__ == "__main__":
    main()
