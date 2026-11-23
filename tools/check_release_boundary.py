#!/usr/bin/env python3
"""Fail closed if a Vercel release folder contains local, private, or unexpected files."""

from __future__ import annotations

import re
import sys
from pathlib import Path

TOP_LEVEL = {
    ".vercelignore", "api", "docs", "package-lock.json", "package.json", "public",
    "server", "src", "static", "vercel.json",
}
FORBIDDEN_COMPONENTS = {
    ".git", ".vercel", ".playwright-cli", "backups", "backup", "blob-backup",
    "data", "dumps", "exports", "local-store-mirror", "node_modules", "output",
    "playwright-report", "screens", "screenshots", "test-results", "work",
}
FORBIDDEN_SUFFIXES = {
    ".7z", ".bak", ".backup", ".crt", ".db", ".dump", ".gz", ".pem", ".p12",
    ".pfx", ".rar", ".sparsebundle", ".sqlite", ".sqlite3", ".tar", ".tgz", ".zip", ".key",
}
SECRET_ASSIGNMENT = re.compile(
    r"(?im)^\s*(?:DATABASE_URL|POSTGRES_URL|LCD_PREVIEW_DATABASE_URL|"
    r"BLOB_READ_WRITE_TOKEN|LCD_PREVIEW_BLOB_READ_WRITE_TOKEN|"
    r"GOOGLE_CLIENT_SECRET|VERCEL_TOKEN|"
    r"LCD_BYPASS_FILE|LCD_OWNER_PASS_FILE)\s*=\s*(?!\s*(?:#|$))\S+"
)
SECRET_PATTERNS = (
    re.compile(r"(?i)postgres(?:ql)?://[^\s:/@]+:[^\s/@]+@"),
    re.compile(r"vercel_blob_(?:rw|read)_[_A-Za-z0-9-]{12,}"),
    re.compile(r"\b(?:ghp|github_pat|xox[baprs])[_-][A-Za-z0-9_-]{16,}\b"),
    re.compile(r"\bsk_(?:live|test)_[A-Za-z0-9]{16,}\b"),
)
TEXT_SUFFIXES = {".css", ".html", ".js", ".json", ".md", ".sh", ".sql", ".txt", ".webmanifest"}


def inspect_release(root: Path) -> list[str]:
    errors: list[str] = []
    if not root.is_dir():
        return ["release folder does not exist"]

    unexpected = sorted(path.name for path in root.iterdir() if path.name not in TOP_LEVEL)
    if unexpected:
        errors.append("unexpected top-level paths: " + ", ".join(unexpected))

    entries = sorted(root.rglob("*"))
    for path in entries:
        rel = path.relative_to(root)
        parts = [part.lower() for part in rel.parts]
        name = path.name.lower()
        if path.is_symlink():
            errors.append(f"symlink is not allowed: {rel}")
            continue
        if any(part in FORBIDDEN_COMPONENTS or part.startswith("web-release-") for part in parts):
            errors.append(f"private or generated path: {rel}")
        if not path.is_file():
            continue
        if name.startswith(".env"):
            errors.append(f"environment file is not allowed: {rel}")
        if name in {"credentials.json", "service-account.json", "id_rsa", "id_ed25519"}:
            errors.append(f"credential file is not allowed: {rel}")
        if name == "lcd-local-mirror.js" or "browser-overrides.json" in name:
            errors.append(f"local mirror implementation or state is not allowed: {rel}")
        if name == "sources.md" or name.startswith("manifest.backup-"):
            errors.append(f"historical asset metadata is not allowed: {rel}")
        if any(name.endswith(suffix) for suffix in FORBIDDEN_SUFFIXES) or name.endswith(".dump.gz"):
            errors.append(f"backup or credential file is not allowed: {rel}")
        if path.suffix.lower() == ".sql" and not rel.as_posix().startswith("server/migrations/"):
            errors.append(f"database export is not allowed: {rel}")

        if path.suffix.lower() in TEXT_SUFFIXES and path.stat().st_size <= 8_000_000:
            text = path.read_text(encoding="utf-8", errors="ignore")
            if SECRET_ASSIGNMENT.search(text) or any(pattern.search(text) for pattern in SECRET_PATTERNS):
                errors.append(f"possible credential material: {rel}")

    public = root / "public"
    public_files = sorted(path.relative_to(root).as_posix() for path in public.rglob("*") if path.is_file()) if public.is_dir() else []
    if public_files != ["public/robots.txt"]:
        errors.append("public/ must contain only public/robots.txt")

    if not (root / "src" / "world-doc.js").is_file():
        errors.append("required world-edit runtime module is missing: src/world-doc.js")

    shared_images = root / "static" / "assets" / "bay-imagery"
    shared_files = sorted(path.relative_to(shared_images).as_posix() for path in shared_images.rglob("*") if path.is_file()) if shared_images.is_dir() else []
    if shared_files != ["cc0-milk-texture.jpg"]:
        errors.append("shared static bay-imagery must contain only the public milk texture")

    builtin = root / "src" / "assets" / "bay-imagery"
    builtin_files = [path for path in builtin.rglob("*") if path.is_file()] if builtin.is_dir() else []
    if len(builtin_files) > 32 or sum(path.stat().st_size for path in builtin_files) > 8_000_000:
        errors.append("built-in imagery exceeds the reviewed public asset boundary")
    manifest_path = builtin / "manifest.json"
    if manifest_path.is_file():
        try:
            import json
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            presets = manifest.get("presets")
            if (set(manifest) != {"presets", "version"} or not isinstance(manifest.get("version"), int)
                    or not isinstance(presets, dict) or len(presets) > 32):
                errors.append("built-in imagery manifest differs from the reviewed public manifest shape")
            else:
                for name, preset in presets.items():
                    if not re.fullmatch(r"[A-Za-z0-9_-]{1,64}", name) or not isinstance(preset, dict):
                        errors.append("built-in imagery manifest contains an invalid preset entry")
                        break
                    url = preset.get("url")
                    digest = preset.get("sha256")
                    filename = preset.get("filename")
                    prefix = "/assets/bay-imagery/"
                    relative = url[len(prefix):] if isinstance(url, str) and url.startswith(prefix) else ""
                    target = builtin.joinpath(*relative.split("/")) if relative else None
                    if (not relative or any(part in ("", ".", "..") for part in relative.split("/"))
                            or not target.is_file() or not isinstance(digest, str)
                            or not re.fullmatch(r"[0-9a-f]{12}", digest)
                            or not isinstance(filename, str) or Path(filename).name != filename):
                        errors.append("built-in imagery manifest references an invalid public asset")
                        break
        except (OSError, ValueError):
            errors.append("built-in imagery manifest is unreadable")

    return sorted(set(errors))


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: python3 tools/check_release_boundary.py <release-folder>", file=sys.stderr)
        return 2
    root = Path(sys.argv[1]).expanduser().resolve()
    errors = inspect_release(root)
    if errors:
        for error in errors:
            print("FAIL " + error, file=sys.stderr)
        return 1
    count = sum(1 for path in root.rglob("*") if path.is_file())
    print(f"Release boundary check passed: {count} files; private mirror, local data, and credentials excluded.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
