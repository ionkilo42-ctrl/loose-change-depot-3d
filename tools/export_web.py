#!/usr/bin/env python3
"""Export the modular simulator as a static, multi-file web app."""

from __future__ import annotations

import argparse
import base64
import fnmatch
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from dev_server import BASELINE, SRC, embedded_three, list_textures, refresh_world  # noqa: E402

DATA_MODULES = (
    "brand.js",
    "layout-23073.js",
    "world-23073.js",
    "merch.js",
    "merch-photos.js",
    "merch-estimated.js",
    "freezer-wall.js",
    "sku.js",
    "freight-model.js",
)
INLINE_MODULES = (
    "bay-imagery.js",
    "checkout3d.js",
    "rooms3d.js",
    "exterior3d.js",
    "mobile3d.js",
    "doors3d.js",
    "perf3d.js",
    "settings3d.js",
    "audio3d.js",
    "freight3d.js",
    "editor3d.js",
)
# Creative Mode (world editor) on the desktop simulator: gizmo/orbit vendor scripts + the live world overlay.
EDITOR_VENDOR = ("editor-vendor/OrbitControls.js", "editor-vendor/TransformControls.js")
WORLD_DIR = ROOT / "world" / "store-23073"


def copy_reviewed_tree(source: Path, destination: Path, ignored_names: tuple[str, ...] = ()) -> None:
    """Copy an unchanged Git-tracked asset tree so local files cannot leak into a release."""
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
        relative_file = Path(repo_path).relative_to(relative)
        if any(fnmatch.fnmatch(part, pattern) for part in relative_file.parts for pattern in ignored_names):
            continue
        target = destination / relative_file
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ROOT / repo_path, target)


def add_shared_client(shell: str, out: Path) -> str:
    """Copy the shared-mode client + PWA files and wire them into index.html."""
    import hashlib

    app = SRC / "app"
    copy_reviewed_tree(app, out / "app", (
        "sw.js", "manifest.webmanifest", "signin.html", "signin.js", "icon-v2-192.png",
        "icon-v2-512.png", "maskable-v2-512.png", "apple-touch-icon-v2.png",
        "lcd-local-mirror.js",
    ))
    shutil.copyfile(app / "manifest.webmanifest", out / "manifest.webmanifest")
    shutil.copyfile(app / "icons" / "apple-touch-icon-lc-v3.png", out / "apple-touch-icon-lc-v3.png")
    shutil.copyfile(app / "icons" / "apple-touch-icon-lc-v3.png", out / "apple-touch-icon.png")
    stamp = hashlib.sha256()
    for f in sorted(out.rglob("*")):
        if f.is_file() and f.suffix in (".js", ".css", ".html", ".webmanifest"):
            stamp.update(f.read_bytes())
    (out / "sw.js").write_text((app / "sw.js").read_text(encoding="utf-8").replace("__BUILD__", stamp.hexdigest()[:12]), encoding="utf-8")
    shell, n = re.subn(r'<link rel="manifest" href="data:[^"]*">', '<link rel="manifest" href="./manifest.webmanifest">', shell)
    if n != 1:
        raise SystemExit("Could not find the inline web manifest link in src/shell3d.html")
    head = (
        '<link rel="apple-touch-icon" href="/apple-touch-icon-lc-v3.png">'
        '<link rel="stylesheet" href="./app/lcd-shared.css">'
        '<script src="./app/lcd-shared.js"></script>'
    )
    return shell.replace("</head>", head + "</head>", 1)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("output", type=Path, help="new, empty output directory")
    parser.add_argument(
        "--shared",
        action="store_true",
        help="build for the shared simulator server, PWA files, and NO uploaded bay images in the static tree",
    )
    args = parser.parse_args()
    refresh_world()
    out = args.output.expanduser().resolve()
    if out.exists() and any(out.iterdir()):
        raise SystemExit(f"Refusing to overwrite non-empty output directory: {out}")
    out.mkdir(parents=True, exist_ok=True)
    assets = out / "assets"
    register = out / "register"
    assets.mkdir(exist_ok=True)
    register.mkdir(exist_ok=True)

    baseline = BASELINE.read_text(encoding="utf-8")
    (assets / "three.min.js").write_text(embedded_three(baseline) + "\n", encoding="utf-8")
    shutil.copyfile(SRC / "GLTFLoader.js", assets / "GLTFLoader.js")
    shutil.copyfile(SRC / "Reflector.js", assets / "Reflector.js")
    copy_reviewed_tree(SRC / "models" / "cookware", assets / "models" / "cookware")
    copy_reviewed_tree(SRC / "models" / "cold", assets / "models" / "cold")
    copy_reviewed_tree(SRC / "models" / "store", assets / "models" / "store")
    copy_reviewed_tree(SRC / "models" / "cosmetics", assets / "models" / "cosmetics")
    copy_reviewed_tree(SRC / "models" / "cleaning", assets / "models" / "cleaning")
    if (SRC / "models" / "lighting").exists():
        copy_reviewed_tree(SRC / "models" / "lighting", assets / "models" / "lighting")
    copy_reviewed_tree(SRC / "assets" / "materials", assets / "materials")
    if (ROOT / "world" / "store-23073" / "textures").is_dir():
        copy_reviewed_tree(ROOT / "world" / "store-23073" / "textures", assets / "materials" / "user")
    copy_reviewed_tree(SRC / "assets" / "brand", assets / "brand")
    if args.shared:
        # Shared builds never ship uploaded bay photos or revision data in the static tree; current assigned images are read through the server.
        (assets / "bay-imagery").mkdir()
        shutil.copyfile(SRC / "assets" / "bay-imagery" / "cc0-milk-texture.jpg", assets / "bay-imagery" / "cc0-milk-texture.jpg")
    else:
        shutil.copytree(SRC / "assets" / "bay-imagery", assets / "bay-imagery")
    underlay = re.search(r'var PLAN_UNDERLAY=\{.*?src:"data:image/jpeg;base64,([^\"]+)"\};', baseline, re.S)
    if not underlay:
        raise SystemExit("Could not extract the embedded store plan image from the v11 baseline")
    (assets / "plan-underlay.jpg").write_bytes(base64.b64decode(underlay.group(1)))
    (assets / "plan-underlay.js").write_text(
        'var PLAN_UNDERLAY={x0:-25,x1:109.5,y0:-8,y1:71,src:"./assets/plan-underlay.jpg"};\n',
        encoding="utf-8",
    )

    for name in DATA_MODULES:
        shutil.copyfile(SRC / name, assets / name)
    shutil.copyfile(SRC / "babycare-package-atlas.jpg", assets / "babycare-package-atlas.jpg")
    shutil.copyfile(SRC / "bread-package-atlas.png", assets / "bread-package-atlas.png")
    shutil.copyfile(SRC / "assets" / "product-hero-atlas.jpg", assets / "product-hero-atlas.jpg")
    store = (SRC / "store3d.js").read_text(encoding="utf-8")
    if store.count("/*@CHECKOUT@*/") != 1:
        raise SystemExit("Expected one checkout insertion point in src/store3d.js")
    core, tail = store.split("/*@CHECKOUT@*/", 1)
    checkout_modules = "\n".join((SRC / name).read_text(encoding="utf-8") for name in INLINE_MODULES)
    (assets / "store3d.js").write_text(core + checkout_modules + tail, encoding="utf-8")

    shell = (SRC / "shell3d.html").read_text(encoding="utf-8")
    css = re.search(r"<style>(.*?)</style>", shell, re.S)
    if not css:
        raise SystemExit("Could not find the simulator stylesheet in src/shell3d.html")
    (assets / "store.css").write_text(css.group(1), encoding="utf-8")
    shell = shell[: css.start()] + '<link rel="stylesheet" href="./assets/store.css">' + shell[css.end() :]
    shell = re.sub(
        r'<p style="font-size:12px">The old stocking prototype.*?</p>',
        '<p style="font-size:12px">Shelf tags marked EST use placeholder product data.</p>',
        shell,
        flags=re.S,
    )
    import json
    world_payload = {
        "base": json.loads((WORLD_DIR / "world.base.json").read_text(encoding="utf-8")),
        "edits": json.loads((WORLD_DIR / "world.edits.json").read_text(encoding="utf-8")),
    }
    (assets / "world-base-23073.json").write_text(json.dumps(world_payload, separators=(",", ":")), encoding="utf-8")
    (assets / "world-base-23073.js").write_text("window.LCD_WORLD_BASE=" + json.dumps(world_payload, separators=(",", ":")).replace("<", "\\u003c") + ";\n", encoding="utf-8")
    (assets / "world-textures.json").write_text(json.dumps({"textures": list_textures()}, separators=(",", ":")), encoding="utf-8")
    shutil.copyfile(SRC / "world-doc.js", assets / "world-doc.js")
    shutil.copyfile(SRC / "world-live.js", assets / "world-live.js")
    vendor = []
    for name in EDITOR_VENDOR:
        shutil.copyfile(SRC / name, assets / Path(name).name)
        vendor.append(Path(name).name)
    data = list(DATA_MODULES)
    at = data.index("world-23073.js") + 1
    live = ["world-doc.js", "world-base-23073.js", *(["/api/world/edits.js"] if args.shared else []), "world-live.js"]
    data[at:at] = live
    scripts = ["three.min.js", "GLTFLoader.js", "Reflector.js", *vendor, "plan-underlay.js", *data, "store3d.js"]
    tags = "\n".join(f'<script defer src="{name if name.startswith("/") else "./assets/" + name}"></script>' for name in scripts)
    if "<!--SCRIPTS-->" not in shell:
        raise SystemExit("Could not find script insertion point in src/shell3d.html")
    shell = shell.replace("<!--SCRIPTS-->", tags, 1)
    if args.shared:
        # The shared app is open access; the index and root routes both lead to the simulator.
        shell = add_shared_client(shell, out)
        (out / "store.html").write_text(shell, encoding="utf-8")
        shutil.copyfile(out / "store.html", out / "index.html")
    else:
        (out / "index.html").write_text(shell, encoding="utf-8")

    register_html = (SRC / "sim.html").read_text(encoding="utf-8")
    close = register_html.lower().rfind("</body>")
    if close < 0:
        raise SystemExit("src/sim.html has no closing body tag")
    bridge = '<script src="../assets/sim-bridge.js"></script>\n'
    register_html = register_html[:close] + bridge + register_html[close:]
    (register / "index.html").write_text(register_html, encoding="utf-8")
    shutil.copyfile(SRC / "sim-bridge.js", assets / "sim-bridge.js")

    (out / "README.md").write_text(
        "# Loose Change Depot web preview\n\n"
        "This is the generated static web build. Edit the modular sources in the simulator project, "
        "then regenerate it from the source project with `python3 tools/export_web.py <new-empty-output-dir>`.\n\n"
        "The 3D walkthrough, cashier simulator, CSS, Three.js runtime, and plan underlay are served as separate files. "
        "The pages send `noindex,nofollow` metadata to crawlers.\n",
        encoding="utf-8",
    )
    print(f"Exported modular web app to {out}")
    print(f"Files: {sum(1 for p in out.rglob('*') if p.is_file())}; size: {sum(p.stat().st_size for p in out.rglob('*') if p.is_file()) / 1024:.0f} KB")


if __name__ == "__main__":
    main()
