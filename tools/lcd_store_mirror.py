#!/usr/bin/env python3
"""Build and reconcile a private, one-way local mirror from an approved LCD backup.

Only the production ``bays``, ``versions`` and ``meta`` tables are restored to a
short-lived local PostgreSQL cluster. The exported manifest deliberately drops
users, sessions, audit records, uploader IDs and notes. Blob objects are copied
by content hash into a user data directory outside the source tree.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import socket
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


PROJECT_ROOT = Path(__file__).resolve().parents[1]
FORMAT = "lcd-local-store-mirror"
SCHEMA_VERSION = 1
SAFE_KEY = re.compile(r"^([0-9a-f]{64})\.(webp|jpg|png)$")
SAFE_BAY_ID = re.compile(r"^[A-Za-z0-9_-]{1,64}$")
SAFE_VERSION_ID = re.compile(r"^[0-9a-f-]{36}$", re.I)
SNAPSHOT_STAMP = re.compile(r"(\d{8}T\d{6}Z)")
MAX_ASSET_BYTES = 25 * 1024 * 1024


class MirrorError(Exception):
    pass


def default_mirror_dir() -> Path:
    return Path.home() / "Library" / "Application Support" / "Loose Change Depot" / "local-store-mirror"


def canonical(value: Any) -> bytes:
    return json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode("utf-8")


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as source:
        for chunk in iter(lambda: source.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def iso_now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")


def safe_mirror_path(value: str | Path, backup_root: Path | None = None) -> Path:
    path = Path(value).expanduser().resolve()
    if path == PROJECT_ROOT or PROJECT_ROOT in path.parents:
        raise MirrorError("The mirror directory must be outside the source checkout.")
    if backup_root:
        source = backup_root.expanduser().resolve()
        if path == source or source in path.parents:
            raise MirrorError("The mirror directory cannot be inside the read-only backup.")
    return path


def find_backup_inputs(backup_root: Path) -> tuple[Path, Path]:
    root = backup_root.expanduser().resolve()
    if not root.is_dir():
        raise MirrorError("The mounted backup directory does not exist.")
    dumps = sorted(root.glob("neon-*/lcd-prod-*.dump"))
    object_roots = sorted(root.glob("blob-backup-*/objects"))
    if len(dumps) != 1 or len(object_roots) != 1:
        raise MirrorError("Expected one Neon dump and one Blob objects directory under the mounted backup.")
    return dumps[0], object_roots[0]


def postgres_bin_dir(dump: Path) -> Path:
    candidates: list[Path] = []
    located = shutil.which("pg_restore")
    if located:
        candidates.append(Path(located).resolve().parent)
    for prefix in (Path("/opt/homebrew/opt"), Path("/usr/local/opt")):
        for major in range(25, 13, -1):
            candidates.append(prefix / f"postgresql@{major}" / "bin")
        candidates.append(prefix / "postgresql" / "bin")

    seen: set[Path] = set()
    for bindir in candidates:
        bindir = bindir.resolve()
        if bindir in seen or not all((bindir / name).is_file() for name in ("pg_restore", "initdb", "pg_ctl", "psql")):
            continue
        seen.add(bindir)
        listed = subprocess.run([str(bindir / "pg_restore"), "--list", str(dump)], capture_output=True, text=True)
        if listed.returncode == 0:
            return bindir
    raise MirrorError("A PostgreSQL client/server new enough to read this backup is required (PostgreSQL 18 for this snapshot).")


def run_quiet(command: list[str], env: dict[str, str] | None = None) -> subprocess.CompletedProcess[str]:
    try:
        result = subprocess.run(command, env=env, capture_output=True, text=True)
    except OSError as error:
        raise MirrorError(f"Could not start required local tool: {Path(command[0]).name}.") from error
    if result.returncode:
        # Never echo database rows or credentials from third-party tool output.
        raise MirrorError(f"Local snapshot extraction failed at {Path(command[0]).name}; no mirror files were changed.")
    return result


def query_json(psql: Path, env: dict[str, str], sql: str) -> Any:
    result = run_quiet([str(psql), "-X", "-q", "-A", "-t", "-c", sql], env)
    try:
        return json.loads(result.stdout.strip())
    except (json.JSONDecodeError, TypeError) as error:
        raise MirrorError("The selected visual-store tables did not produce a valid snapshot.") from error


def read_visual_tables(dump: Path) -> tuple[list[dict[str, Any]], list[dict[str, Any]], int | None]:
    bindir = postgres_bin_dir(dump)
    temp = tempfile.TemporaryDirectory(prefix="lcd-local-extract-")
    root = Path(temp.name)
    data_dir = root / "data"
    socket_dir = root / "socket"
    socket_dir.mkdir(mode=0o700)
    probe = socket.socket()
    probe.bind(("127.0.0.1", 0))
    port = probe.getsockname()[1]
    probe.close()

    env = os.environ.copy()
    for key in tuple(env):
        if key.startswith("PG"):
            env.pop(key)
    env.update({"PGHOST": str(socket_dir), "PGPORT": str(port), "PGUSER": "lcd_mirror", "PGDATABASE": "postgres"})
    started = False
    try:
        run_quiet([str(bindir / "initdb"), "-D", str(data_dir), "-A", "trust", "-U", "lcd_mirror", "--no-locale", "--encoding=UTF8", "--no-instructions"])
        options = f"-c listen_addresses='' -c unix_socket_directories={socket_dir} -c port={port}"
        run_quiet([str(bindir / "pg_ctl"), "-D", str(data_dir), "-l", str(root / "postgres.log"), "-o", options, "-w", "start"])
        started = True
        run_quiet([
            str(bindir / "pg_restore"), "--exit-on-error", "--no-owner", "--no-privileges", "--schema=public",
            "--table=bays", "--table=versions", "--table=meta", "-d", "postgres", str(dump),
        ], env)

        bays = query_json(bindir / "psql", env, """
SELECT COALESCE(json_agg(json_build_object(
  'id', id, 'revision', rev, 'sequence', seq, 'currentVersionId', current
) ORDER BY id), '[]'::json)::text FROM public.bays;
""")
        versions = query_json(bindir / "psql", env, """
SELECT COALESCE(json_agg(json_build_object(
  'id', id, 'bayId', bay_id, 'blobKey', blob_key, 'uploadedAt', uploaded_at,
  'removedAt', deleted_at, 'width', data->'width', 'height', data->'height',
  'bytes', data->'bytes', 'sha256', data->'sha256', 'fit', data->'fit',
  'rails', data->'rails', 'edit', data->'edit', 'originalKey', data->>'originalKey'
) ORDER BY uploaded_at, id), '[]'::json)::text FROM public.versions;
""")
        cursor_value = query_json(bindir / "psql", env, """
SELECT COALESCE((SELECT value::text FROM public.meta WHERE key='cursor'), 'null')::json;
""")
        if not isinstance(bays, list) or not isinstance(versions, list):
            raise MirrorError("The selected visual-store tables are incomplete.")
        return bays, versions, cursor_value if isinstance(cursor_value, int) else None
    finally:
        if started:
            subprocess.run([str(bindir / "pg_ctl"), "-D", str(data_dir), "-m", "immediate", "-w", "stop"], capture_output=True, text=True)
        temp.cleanup()


def snapshot_from_backup(backup_root: Path) -> tuple[dict[str, Any], dict[str, Path]]:
    dump, object_root = find_backup_inputs(backup_root)
    bay_rows, version_rows, cursor = read_visual_tables(dump)
    stamp = SNAPSHOT_STAMP.search(dump.name)
    captured_at = None
    if stamp:
        parsed = datetime.strptime(stamp.group(1), "%Y%m%dT%H%M%SZ").replace(tzinfo=timezone.utc)
        captured_at = parsed.isoformat(timespec="seconds").replace("+00:00", "Z")
    if not captured_at:
        raise MirrorError("The database dump filename does not contain a recognized UTC snapshot timestamp.")

    bays_by_id: dict[str, dict[str, Any]] = {}
    for row in bay_rows:
        bay_id = str(row.get("id", ""))
        if not SAFE_BAY_ID.fullmatch(bay_id) or bay_id in bays_by_id:
            raise MirrorError("The backup contains an invalid or duplicate bay ID.")
        current = row.get("currentVersionId")
        if current is not None and not SAFE_VERSION_ID.fullmatch(str(current)):
            raise MirrorError("The backup contains an invalid current version pointer.")
        bays_by_id[bay_id] = {
            "id": bay_id,
            "revision": int(row.get("revision") or 0),
            "sequence": int(row.get("sequence") or 0),
            "currentVersionId": str(current) if current is not None else None,
            "currentKind": "image" if current is not None else "placeholder",
        }

    assets: dict[str, dict[str, Any]] = {}
    source_paths: dict[str, Path] = {}
    versions_by_id: dict[str, dict[str, Any]] = {}

    def add_asset(key_value: Any, role: str) -> dict[str, Any] | None:
        if not key_value:
            return None
        key = str(key_value)
        match = SAFE_KEY.fullmatch(key)
        if not match:
            raise MirrorError("A referenced production image key is invalid.")
        digest, extension = match.groups()
        path = object_root / "bays" / key
        if not path.is_file():
            raise MirrorError("A referenced image is missing from the mounted backup.")
        size = path.stat().st_size
        if size <= 0 or size > MAX_ASSET_BYTES:
            raise MirrorError("A referenced image failed its content-hash or size check.")
        mime = {"webp": "image/webp", "jpg": "image/jpeg", "png": "image/png"}[extension]
        asset = assets.get(digest)
        if asset is None:
            if sha256_file(path) != digest:
                raise MirrorError("A referenced image failed its content-hash or size check.")
            asset = assets.setdefault(digest, {"sha256": digest, "extension": extension, "mime": mime, "bytes": size, "roles": []})
        if asset["extension"] != extension or asset["bytes"] != size:
            raise MirrorError("Different production image objects share an unexpected content hash.")
        if role not in asset["roles"]:
            asset["roles"].append(role)
        source_paths[digest] = path
        return {"sha256": digest, "extension": extension, "mime": mime, "bytes": size}

    for row in version_rows:
        version_id = str(row.get("id", ""))
        bay_id = str(row.get("bayId", ""))
        if not SAFE_VERSION_ID.fullmatch(version_id) or version_id in versions_by_id:
            raise MirrorError("The backup contains an invalid or duplicate image-version ID.")
        if not SAFE_BAY_ID.fullmatch(bay_id):
            raise MirrorError("The backup contains an invalid image-version bay ID.")
        render = add_asset(row.get("blobKey"), "processed")
        original = add_asset(row.get("originalKey"), "original")
        if not render:
            raise MirrorError("An image version has no processed image.")
        declared_hash = row.get("sha256")
        if declared_hash and str(declared_hash).lower() != render["sha256"]:
            raise MirrorError("An image version's recorded hash does not match its Blob object.")
        rails = row.get("rails")
        if rails is not None and not isinstance(rails, list):
            rails = None
        edit = row.get("edit")
        if not isinstance(edit, dict):
            edit = None
        version = {
            "id": version_id,
            "bayId": bay_id,
            "uploadedAt": int(row.get("uploadedAt") or 0),
            "removedAt": int(row["removedAt"]) if row.get("removedAt") is not None else None,
            "render": render,
            "original": original,
            "width": row.get("width"),
            "height": row.get("height"),
            "fit": "shelves" if row.get("fit") == "shelves" else "cover",
            "rails": rails,
            "edit": edit,
        }
        versions_by_id[version_id] = version

    for bay in bays_by_id.values():
        version_id = bay["currentVersionId"]
        if version_id is not None:
            current_version = versions_by_id.get(version_id)
            if current_version is None or current_version["bayId"] != bay["id"]:
                raise MirrorError("A bay's current pointer does not resolve to a version for that bay.")

    snapshot_id = dump.stem.removeprefix("lcd-prod-")
    snapshot = {
        "format": FORMAT,
        "schemaVersion": SCHEMA_VERSION,
        "source": {"kind": "offline-production-backup", "snapshotId": snapshot_id, "capturedAt": captured_at, "cursor": cursor},
        "bays": sorted(bays_by_id.values(), key=lambda row: row["id"]),
        "versions": sorted(versions_by_id.values(), key=lambda row: (row["bayId"], row["uploadedAt"], row["id"])),
        "assets": sorted(assets.values(), key=lambda row: row["sha256"]),
    }
    return snapshot, source_paths


def read_existing_manifest(mirror_dir: Path) -> dict[str, Any] | None:
    path = mirror_dir / "manifest.json"
    if not path.is_file():
        return None
    try:
        value = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        raise MirrorError("The existing local mirror manifest is unreadable; it was left untouched.") from error
    if not isinstance(value, dict):
        raise MirrorError("The existing local mirror manifest is invalid; it was left untouched.")
    if value.get("format") != FORMAT or value.get("schemaVersion") != SCHEMA_VERSION:
        raise MirrorError("The existing local mirror manifest uses an unsupported format; it was left untouched.")
    if any(not isinstance(value.get(key), list) for key in ("bays", "versions", "assets")):
        raise MirrorError("The existing local mirror manifest is incomplete; it was left untouched.")
    return value


def read_override_state(mirror_dir: Path) -> dict[str, list[str]]:
    path = mirror_dir / "browser-overrides.json"
    if not path.is_file():
        return {"ids": [], "hiddenIds": []}
    try:
        value = json.loads(path.read_text(encoding="utf-8"))
        ids = value.get("ids") if isinstance(value, dict) else None
        hidden = value.get("hiddenIds", []) if isinstance(value, dict) else None
        valid = lambda rows: isinstance(rows, list) and all(isinstance(x, str) and SAFE_BAY_ID.fullmatch(x) for x in rows)
        if not valid(ids) or not valid(hidden):
            raise ValueError
        return {"ids": sorted(set(ids)), "hiddenIds": sorted(set(hidden))}
    except (OSError, json.JSONDecodeError, ValueError) as error:
        raise MirrorError("The local browser-override inventory is invalid; it was left untouched.") from error


def bay_signature(row: dict[str, Any]) -> bytes:
    return canonical({key: row.get(key) for key in ("revision", "sequence", "currentVersionId", "currentKind")})


def version_signature(row: dict[str, Any]) -> bytes:
    return canonical({key: row.get(key) for key in ("bayId", "uploadedAt", "removedAt", "render", "original", "width", "height", "fit", "rails", "edit")})


def diff_rows(old_rows: list[dict[str, Any]], new_rows: list[dict[str, Any]], key_name: str, signature) -> dict[str, list[str]]:
    old = {str(row[key_name]): row for row in old_rows}
    new = {str(row[key_name]): row for row in new_rows}
    changes = {name: [] for name in ("added", "removed", "changed", "unchanged")}
    for item_id in sorted(set(old) | set(new)):
        if item_id not in old:
            changes["added"].append(item_id)
        elif item_id not in new:
            changes["removed"].append(item_id)
        elif signature(old[item_id]) != signature(new[item_id]):
            changes["changed"].append(item_id)
        else:
            changes["unchanged"].append(item_id)
    return changes


def build_plan(snapshot: dict[str, Any], source_paths: dict[str, Path], mirror_dir: Path) -> dict[str, Any]:
    old = read_existing_manifest(mirror_dir)
    override_state = read_override_state(mirror_dir)
    overrides = sorted(set(override_state["ids"]) | set(override_state["hiddenIds"]))
    old_bays = old.get("bays", []) if old else []
    old_versions = old.get("versions", []) if old else []
    bay_changes = diff_rows(old_bays, snapshot["bays"], "id", bay_signature)
    version_changes = diff_rows(old_versions, snapshot["versions"], "id", version_signature)
    changed_bays = set(bay_changes["added"] + bay_changes["removed"] + bay_changes["changed"])
    local_conflicts = sorted(changed_bays.intersection(overrides))

    old_assets = {str(row.get("sha256")) for row in (old.get("assets", []) if old else [])}
    new_assets = {str(row["sha256"]): row for row in snapshot["assets"]}
    missing_assets: list[str] = []
    reused_assets: list[str] = []
    asset_conflicts: list[str] = []
    image_dir = mirror_dir / "images"
    for digest, row in sorted(new_assets.items()):
        dest = image_dir / f"{digest}.{row['extension']}"
        if not dest.exists():
            missing_assets.append(digest)
        elif not dest.is_file() or sha256_file(dest) != digest:
            asset_conflicts.append(digest)
        else:
            reused_assets.append(digest)

    plan_payload = {
        "snapshotHash": hashlib.sha256(canonical(snapshot)).hexdigest(),
        "oldManifestHash": hashlib.sha256(canonical(old)).hexdigest() if old is not None else None,
        "overrides": override_state,
        "bayChanges": bay_changes,
        "versionChanges": version_changes,
        "missingAssets": missing_assets,
        "assetConflicts": asset_conflicts,
    }
    plan_digest = hashlib.sha256(canonical(plan_payload)).hexdigest()
    stale_assets = sorted(old_assets - set(new_assets))
    return {
        "snapshot": snapshot,
        "sourcePaths": source_paths,
        "old": old,
        "mirrorDir": mirror_dir,
        "overrides": overrides,
        "overrideState": override_state,
        "bayChanges": bay_changes,
        "versionChanges": version_changes,
        "localConflicts": local_conflicts,
        "missingAssets": missing_assets,
        "reusedAssets": reused_assets,
        "assetConflicts": asset_conflicts,
        "staleAssetsKept": stale_assets,
        "digest": plan_digest,
    }


def print_changes(label: str, changes: dict[str, list[str]]) -> None:
    counts = " ".join(f"{name}={len(changes[name])}" for name in ("added", "changed", "removed", "unchanged"))
    print(f"{label}: {counts}")
    for name in ("added", "changed", "removed"):
        values = changes[name]
        if values:
            sample = ", ".join(values[:12])
            suffix = f" (+{len(values) - 12} more)" if len(values) > 12 else ""
            print(f"  {name}: {sample}{suffix}")


def print_plan(plan: dict[str, Any]) -> None:
    source = plan["snapshot"]["source"]
    print(f"Production snapshot: {source['snapshotId']} captured {source['capturedAt']} (cursor {source['cursor']})")
    active = sum(1 for row in plan["snapshot"]["bays"] if row.get("currentVersionId"))
    print(f"Snapshot state: bays={len(plan['snapshot']['bays'])} active-photos={active} placeholders={len(plan['snapshot']['bays']) - active}")
    print_changes("Bay states", plan["bayChanges"])
    print_changes("Versions", plan["versionChanges"])
    print(f"Assets: total={len(plan['snapshot']['assets'])} reused={len(plan['reusedAssets'])} new={len(plan['missingAssets'])} stale-kept={len(plan['staleAssetsKept'])} conflicts={len(plan['assetConflicts'])}")
    print(f"Local edit conflicts: {len(plan['localConflicts'])} (photo overrides={len(plan['overrideState']['ids'])}, placeholder overrides={len(plan['overrideState']['hiddenIds'])})")
    if plan["localConflicts"]:
        print("  preserved local bay overrides: " + ", ".join(plan["localConflicts"][:20]))
    if plan["assetConflicts"]:
        print("  corrupted or conflicting content-addressed files: " + ", ".join(plan["assetConflicts"][:12]))
    print(f"Plan SHA-256: {plan['digest']}")


def write_atomic(path: Path, data: bytes) -> None:
    path.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
    fd, temp_name = tempfile.mkstemp(prefix=f".{path.name}.", suffix=".tmp", dir=path.parent)
    temp_path = Path(temp_name)
    try:
        os.fchmod(fd, 0o600)
        with os.fdopen(fd, "wb") as out:
            out.write(data)
            out.flush()
            os.fsync(out.fileno())
        os.replace(temp_path, path)
    finally:
        try:
            temp_path.unlink()
        except FileNotFoundError:
            pass


def apply_plan(plan: dict[str, Any]) -> None:
    if plan["assetConflicts"]:
        raise MirrorError("The refresh has content-addressed file conflicts. Resolve them before applying.")
    mirror_dir: Path = plan["mirrorDir"]
    images_dir = mirror_dir / "images"
    mirror_dir.mkdir(parents=True, exist_ok=True, mode=0o700)
    os.chmod(mirror_dir, 0o700)
    images_dir.mkdir(mode=0o700, exist_ok=True)
    os.chmod(images_dir, 0o700)

    for digest in plan["missingAssets"]:
        source = plan["sourcePaths"][digest]
        asset = next(item for item in plan["snapshot"]["assets"] if item["sha256"] == digest)
        destination = images_dir / f"{digest}.{asset['extension']}"
        fd, temp_name = tempfile.mkstemp(prefix=f".{digest}.", suffix=".tmp", dir=images_dir)
        temp_path = Path(temp_name)
        try:
            with os.fdopen(fd, "wb") as out, source.open("rb") as src:
                os.chmod(temp_path, 0o600)
                shutil.copyfileobj(src, out, length=1024 * 1024)
                out.flush()
                os.fsync(out.fileno())
            if sha256_file(temp_path) != digest:
                raise MirrorError("A source image changed during copy; the manifest was not applied.")
            os.replace(temp_path, destination)
        finally:
            try:
                temp_path.unlink()
            except FileNotFoundError:
                pass

    manifest = dict(plan["snapshot"])
    manifest["appliedAt"] = iso_now()
    manifest["planSha256"] = plan["digest"]
    manifest["localOverrideCount"] = len(plan["overrides"])
    manifest["localPhotoOverrideCount"] = len(plan["overrideState"]["ids"])
    manifest["localPlaceholderOverrideCount"] = len(plan["overrideState"]["hiddenIds"])
    write_atomic(mirror_dir / "manifest.json", (json.dumps(manifest, indent=2, ensure_ascii=False) + "\n").encode("utf-8"))
    print(f"Applied snapshot {manifest['source']['snapshotId']} at {manifest['appliedAt']}.")
    print(f"Local state: {len(manifest['bays'])} bays, {len(manifest['versions'])} versions, {len(manifest['assets'])} image objects.")
    print(f"Reused {len(plan['reusedAssets'])} images; copied {len(plan['missingAssets'])}; preserved {len(plan['overrideState']['ids'])} local photo overrides and {len(plan['overrideState']['hiddenIds'])} local placeholder overrides.")
    print("Older image objects were retained; no production system or source backup was changed.")


def command_preview(args: argparse.Namespace) -> None:
    backup = Path(args.backup_root).expanduser().resolve()
    mirror = safe_mirror_path(args.mirror_dir or default_mirror_dir(), backup)
    snapshot, paths = snapshot_from_backup(backup)
    print_plan(build_plan(snapshot, paths, mirror))


def command_apply(args: argparse.Namespace) -> None:
    backup = Path(args.backup_root).expanduser().resolve()
    mirror = safe_mirror_path(args.mirror_dir or default_mirror_dir(), backup)
    snapshot, paths = snapshot_from_backup(backup)
    plan = build_plan(snapshot, paths, mirror)
    print_plan(plan)
    if args.approve != plan["digest"]:
        raise MirrorError("The plan digest does not match. Review a fresh preview and pass its exact SHA-256 with --approve.")
    if plan["assetConflicts"]:
        raise MirrorError("This plan contains asset conflicts and cannot be applied.")
    apply_plan(plan)


def command_status(args: argparse.Namespace) -> None:
    mirror = safe_mirror_path(args.mirror_dir or default_mirror_dir())
    manifest = read_existing_manifest(mirror)
    if manifest is None:
        print("No local store mirror is installed.")
        return
    source = manifest.get("source", {})
    active = sum(1 for row in manifest.get("bays", []) if row.get("currentVersionId"))
    overrides = read_override_state(mirror)
    print(f"Snapshot: {source.get('snapshotId')} captured {source.get('capturedAt')} (cursor {source.get('cursor')})")
    print(f"Applied: {manifest.get('appliedAt', 'unknown')}")
    print(f"Local state: {len(manifest.get('bays', []))} bays, {active} active photos, {len(manifest.get('bays', [])) - active} placeholders, {len(manifest.get('versions', []))} versions, {len(manifest.get('assets', []))} image objects.")
    print(f"Browser overrides: {len(overrides['ids'])} local photos, {len(overrides['hiddenIds'])} local placeholders.")
    print(f"Mirror directory: {mirror}")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    preview = sub.add_parser("preview", help="inspect a backup refresh without changing the local mirror")
    preview.add_argument("--backup-root", required=True, help="mounted, read-only LCD data-backup volume")
    preview.add_argument("--mirror-dir", help="private local data directory (defaults to ~/Library/Application Support/Loose Change Depot/local-store-mirror)")
    preview.set_defaults(func=command_preview)
    apply = sub.add_parser("apply", help="apply a previously reviewed plan by its exact preview digest")
    apply.add_argument("--backup-root", required=True, help="mounted, read-only LCD data-backup volume")
    apply.add_argument("--mirror-dir", help="private local data directory")
    apply.add_argument("--approve", required=True, help="exact Plan SHA-256 shown by preview")
    apply.set_defaults(func=command_apply)
    status = sub.add_parser("status", help="report the currently applied local mirror")
    status.add_argument("--mirror-dir", help="private local data directory")
    status.set_defaults(func=command_status)
    args = parser.parse_args()
    try:
        args.func(args)
        return 0
    except MirrorError as error:
        print(f"Mirror error: {error}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
