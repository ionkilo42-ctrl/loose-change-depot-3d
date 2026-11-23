#!/usr/bin/env python3
"""Verify a reviewed Vercel candidate against its adjacent SHA-256 manifest."""

from __future__ import annotations

import hashlib
import json
import sys
from pathlib import Path, PurePosixPath

sys.path.insert(0, str(Path(__file__).resolve().parent))
from check_release_boundary import inspect_release

TREE_ALGORITHM = "SHA-256 over records sorted by relative-path UTF-8 bytes: relative-path + NUL + per-file-SHA-256 + LF"


def verify(root: Path, manifest_path: Path) -> list[str]:
    errors: list[str] = []
    if not root.is_dir():
        return ["candidate folder does not exist"]
    if not manifest_path.is_file():
        return ["manifest file does not exist"]
    try:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return ["manifest is unreadable"]

    if manifest.get("absolute_path") != str(root.resolve()):
        errors.append("manifest absolute_path does not match the candidate folder")
    if manifest.get("artifact") != root.name:
        errors.append("manifest artifact name does not match the candidate folder")
    if manifest.get("tree_sha256_algorithm") != TREE_ALGORITHM:
        errors.append("unsupported tree SHA-256 algorithm")

    records = manifest.get("files")
    if not isinstance(records, list):
        return sorted(set(errors + ["manifest files entry is invalid"]))
    paths: list[str] = []
    for item in records:
        if not isinstance(item, dict) or not isinstance(item.get("path"), str):
            errors.append("manifest contains an invalid file entry")
            continue
        rel = item["path"]
        parsed = PurePosixPath(rel)
        if (parsed.is_absolute() or not parsed.parts or "\\" in rel or str(parsed) != rel
                or any(part in ("", ".", "..") for part in parsed.parts)):
            errors.append(f"unsafe manifest path: {rel}")
            continue
        paths.append(rel)
    if paths != sorted(paths, key=lambda value: value.encode("utf-8")) or len(paths) != len(set(paths)):
        errors.append("manifest file paths are unsorted or duplicated")

    actual: list[str] = []
    for path in root.rglob("*"):
        if path.is_symlink():
            errors.append(f"candidate symlink is not allowed: {path.relative_to(root)}")
        elif path.is_file():
            actual.append(path.relative_to(root).as_posix())
    if sorted(actual) != sorted(paths):
        errors.append("candidate file list does not match the manifest")

    computed_records: list[dict[str, object]] = []
    for item in records:
        if not isinstance(item, dict) or not isinstance(item.get("path"), str):
            continue
        rel = item["path"]
        try:
            parsed = PurePosixPath(rel)
            if (parsed.is_absolute() or not parsed.parts or "\\" in rel or str(parsed) != rel
                    or any(part in ("", ".", "..") for part in parsed.parts)):
                errors.append(f"unsafe manifest path: {rel}")
                continue
            target = root
            unsafe = False
            for part in parsed.parts:
                target = target / part
                if target.is_symlink():
                    unsafe = True
                    break
            if unsafe or not target.is_file():
                errors.append(f"manifest file is missing or unsafe: {rel}")
                continue
            data = target.read_bytes()
        except OSError:
            errors.append(f"manifest file cannot be read: {rel}")
            continue
        digest = hashlib.sha256(data).hexdigest()
        if item.get("bytes") != len(data) or item.get("sha256") != digest:
            errors.append(f"SHA-256 or byte count mismatch: {rel}")
        computed_records.append({"path": rel, "bytes": len(data), "sha256": digest})

    total = sum(int(item["bytes"]) for item in computed_records)
    maximum = max((int(item["bytes"]) for item in computed_records), default=0)
    if manifest.get("file_count") != len(actual):
        errors.append("manifest file_count does not match the candidate")
    if manifest.get("total_bytes") != total:
        errors.append("manifest total_bytes does not match the candidate")
    if manifest.get("total_megabytes_decimal") != round(total / 1_000_000, 3):
        errors.append("manifest total_megabytes_decimal does not match the candidate")
    if manifest.get("maximum_file_bytes") != maximum:
        errors.append("manifest maximum_file_bytes does not match the candidate")

    tree_input = "".join(item["path"] + "\0" + item["sha256"] + "\n" for item in computed_records).encode("utf-8")
    if hashlib.sha256(tree_input).hexdigest() != manifest.get("tree_sha256"):
        errors.append("tree SHA-256 mismatch")

    errors.extend(inspect_release(root))
    return sorted(set(errors))


def main() -> int:
    if len(sys.argv) != 3:
        print("Usage: python3 tools/verify_release_manifest.py <candidate-folder> <manifest.json>", file=sys.stderr)
        return 2
    root = Path(sys.argv[1]).expanduser().resolve()
    manifest_path = Path(sys.argv[2]).expanduser().resolve()
    errors = verify(root, manifest_path)
    if errors:
        for error in errors:
            print("FAIL " + error, file=sys.stderr)
        return 1
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    print(f"Manifest verified: {manifest['file_count']} files, {manifest['total_megabytes_decimal']:.3f} MB; release boundary passed; source {manifest['generated_from_commit'][:7]}.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
