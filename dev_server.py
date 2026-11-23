#!/usr/bin/env python3
"""Serve a private, auto-reloading preview from the modular source files.

This snapshot omits the vendored Three.js file and the private plan underlay.
The already-built v11 HTML supplies those two unchanged runtime assets; every
editable application module is rebuilt from src/ on each page request.
"""

from __future__ import annotations

import argparse
import base64
import hashlib
import hmac
import http.server
import io
import ipaddress
import json
import os
import re
import secrets
import shutil
import subprocess
import socketserver
import tempfile
import threading
import uuid
import zipfile
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse


ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
BASELINE = Path.home() / "Downloads" / "loose-change-depot-v11.html"
HOST = "127.0.0.1"
PORT = 4180
LOCAL_HOSTS = {f"127.0.0.1:{PORT}", f"localhost:{PORT}"}
ALLOWED_HOSTS = set(LOCAL_HOSTS)
LAN_ADDRESS = None
LAN_NETWORK = None
MIRROR_DEFAULT = Path.home() / "Library" / "Application Support" / "Loose Change Depot" / "local-store-mirror"
MIRROR_DIR = Path(os.environ.get("LCD_LOCAL_MIRROR_DIR", str(MIRROR_DEFAULT))).expanduser().resolve()
if MIRROR_DIR == ROOT or ROOT in MIRROR_DIR.parents:
    raise RuntimeError("LCD_LOCAL_MIRROR_DIR must be outside the source checkout.")
MIRROR_TOKEN = secrets.token_urlsafe(32)
MIRROR_SCRIPT = SRC / "app" / "lcd-local-mirror.js"
MIRROR_MANIFEST = MIRROR_DIR / "manifest.json"
WORLD_DIR = ROOT / "world" / "store-23073"
WORLD_DRAFTS_DIR = ROOT / "work" / "lcd-world-editor-drafts"
USER_TEX_DIR = WORLD_DIR / "textures"
LOCAL_PHOTO_INBOX_DIR = Path(os.environ.get("LCD_LOCAL_PHOTO_INBOX_DIR", str(Path.home() / "Library" / "Application Support" / "Loose Change Depot" / "local-photo-inbox"))).expanduser()
USER_TEX_MAX_BYTES = 8 * 1024 * 1024
LOCAL_PHOTO_MAX_BYTES = 40 * 1024 * 1024
WORLD_DRAFT_SCHEMA = "lcd.world.drafts/1"
WORLD_DRAFTS_LOCK = threading.Lock()
WORLD_EDITS_LOCK = threading.Lock()
LOCAL_PHOTO_INBOX_LOCK = threading.Lock()
EDITOR_VENDOR = ("editor-vendor/OrbitControls.js", "editor-vendor/TransformControls.js")

MODULES = (
    "brand.js",
    "world-23073.js",
    "layout-23073.js",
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
WATCHED = (
    BASELINE,
    SRC / "shell3d.html",
    SRC / "sim.html",
    SRC / "sim-bridge.js",
    *(SRC / name for name in MODULES),
    *(SRC / name for name in INLINE_MODULES),
    *(SRC / name for name in EDITOR_VENDOR),
    WORLD_DIR / "world.base.json",
    WORLD_DIR / "world.edits.json",
    WORLD_DIR / "textures",
    ROOT / "tools" / "world_compile.js",
    ROOT / "tools" / "world_extract_m0.js",
    SRC / "world-doc.js",
    SRC / "world-23073.js",
    SRC / "app" / "lcd-shared.js",
    SRC / "app" / "lcd-shared.css",
    MIRROR_SCRIPT,
    MIRROR_MANIFEST,
    SRC / "app" / "signin.html",
    SRC / "app" / "signin.js",
    SRC / "app" / "manifest.webmanifest",
    SRC / "app" / "sw.js",
    *(SRC / "app" / "icons").rglob("*.png"),
    SRC / "store3d.js",
    SRC / "GLTFLoader.js",
    SRC / "Reflector.js",
    *(path for path in (SRC / "models").rglob("*.glb")),
    SRC / "plan-underlay.jpg",
    SRC / "babycare-package-atlas.jpg",
    SRC / "bread-package-atlas.png",
    SRC / "assets" / "product-hero-atlas.jpg",
    *(SRC / "assets" / "brand").rglob("*"),
    *(SRC / "assets" / "materials").rglob("*.jpg"),
    *(SRC / "assets" / "materials").rglob("*.png"),
    *(SRC / "assets" / "materials").rglob("*.mp4"),
    *(USER_TEX_DIR.rglob("*")),
)


def list_textures() -> list:
    """Texture sets the editor can offer, including its local uploaded textures."""
    out = []
    root = SRC / "assets" / "materials"
    for folder in sorted(p for p in root.iterdir() if p.is_dir()):
        color = next((f for f in ("color.jpg", "color.png", "color.webp") if (folder / f).is_file()), None)
        if not color:
            continue
        entry = {"name": folder.name, "map": f"/assets/materials/{folder.name}/{color}", "builtin": True}
        for key, stem in (("normal", "normal"), ("rmap", "roughness")):
            found = next((f for f in (f"{stem}.jpg", f"{stem}.png", f"{stem}.webp") if (folder / f).is_file()), None)
            if found:
                entry[key] = f"/assets/materials/{folder.name}/{found}"
        out.append(entry)
    if USER_TEX_DIR.is_dir():
        for image in sorted(USER_TEX_DIR.iterdir()):
            if image.is_file() and image.suffix.lower() in (".jpg", ".png", ".webp") and not image.name.startswith("."):
                out.append({"name": image.stem, "map": f"/assets/materials/user/{image.name}", "builtin": False})
    return out


def parse_port(value: str) -> int:
    try:
        port = int(value)
    except ValueError as error:
        raise argparse.ArgumentTypeError("port must be an integer from 1 to 65535") from error
    if not 1 <= port <= 65535:
        raise argparse.ArgumentTypeError("port must be an integer from 1 to 65535")
    return port


def refresh_world() -> None:
    """Compile the reviewed world source into generated runtime modules."""
    node = world_node_binary()
    if not node:
        print("warning: node not found; using committed generated world modules", flush=True)
        return
    subprocess.run([node, str(ROOT / "tools" / "world_compile.js")], check=True, cwd=ROOT, stdout=subprocess.DEVNULL)


def world_node_binary() -> str | None:
    """Prefer an explicitly pinned Node, then the working project Node 22 fallback."""
    fallback = Path.home() / ".nvm" / "versions" / "node" / "v22.22.0" / "bin" / "node"
    candidates = [os.environ.get("LCD_NODE_BINARY"), shutil.which("node"), str(fallback)]
    seen = set()
    for candidate in candidates:
        if not candidate or candidate in seen or not Path(candidate).is_file():
            continue
        seen.add(candidate)
        try:
            check = subprocess.run([candidate, "--version"], capture_output=True, text=True, timeout=4)
            if check.returncode == 0:
                return candidate
        except (OSError, subprocess.SubprocessError):
            continue
    return None


def world_draft_path(draft_id: str) -> Path | None:
    if not re.fullmatch(r"[0-9a-f-]{36}", draft_id or "", re.I):
        return None
    return WORLD_DRAFTS_DIR / (draft_id.lower() + ".json")


def world_draft_summary(draft: dict) -> dict:
    versions = draft.get("versions") if isinstance(draft.get("versions"), list) else []
    latest = versions[-1] if versions else {}
    return {
        "id": draft.get("id"), "title": draft.get("title", "Untitled world draft"),
        "createdAt": draft.get("createdAt"), "updatedAt": draft.get("updatedAt"),
        "baseRevision": draft.get("baseRevision"), "revision": draft.get("revision", 0),
        "opsCount": len(latest.get("ops", [])),
        "versions": [{"revision": v.get("revision"), "savedAt": v.get("savedAt"), "opsCount": len(v.get("ops", []))} for v in versions],
    }


LOCAL_PHOTO_TYPES = {
    "image/jpeg": ("jpg", lambda b: b.startswith(b"\xff\xd8\xff")),
    "image/png": ("png", lambda b: b.startswith(b"\x89PNG\r\n\x1a\n")),
    "image/webp": ("webp", lambda b: len(b) >= 12 and b[:4] == b"RIFF" and b[8:12] == b"WEBP"),
    "image/gif": ("gif", lambda b: b.startswith((b"GIF87a", b"GIF89a"))),
    "image/avif": ("avif", lambda b: len(b) >= 12 and b[4:8] == b"ftyp" and b[8:12] in (b"avif", b"avis")),
    "image/heic": ("heic", lambda b: len(b) >= 12 and b[4:8] == b"ftyp" and b[8:12] in (b"heic", b"heix", b"hevc", b"hevx", b"mif1")),
    "image/bmp": ("bmp", lambda b: b.startswith(b"BM")),
    "image/tiff": ("tif", lambda b: b.startswith((b"II*\x00", b"MM\x00*"))),
}


def local_photo_paths(photo_id: str) -> tuple[Path, Path] | None:
    if not re.fullmatch(r"[0-9a-f]{32}", photo_id or ""):
        return None
    root = LOCAL_PHOTO_INBOX_DIR
    if root.is_symlink():
        return None
    metadata_path = root / f"{photo_id}.json"
    if metadata_path.is_symlink() or not metadata_path.is_file() or metadata_path.stat().st_size > 16 * 1024:
        return None
    try:
        metadata = json.loads(metadata_path.read_text(encoding="utf-8"))
        extension = metadata.get("extension")
        if extension not in {item[0] for item in LOCAL_PHOTO_TYPES.values()}:
            return None
    except (OSError, ValueError, AttributeError):
        return None
    image_path = root / f"{photo_id}.{extension}"
    if image_path.is_symlink() or not image_path.is_file() or image_path.stat().st_size > LOCAL_PHOTO_MAX_BYTES:
        return None
    return image_path, metadata_path


def list_local_photos() -> list[dict]:
    root = LOCAL_PHOTO_INBOX_DIR
    if root.is_symlink() or not root.is_dir():
        return []
    photos = []
    for path in root.glob("*.json"):
        if path.is_symlink() or not re.fullmatch(r"[0-9a-f]{32}\.json", path.name):
            continue
        found = local_photo_paths(path.stem)
        if not found:
            continue
        image_path, meta_path = found
        try:
            item = json.loads(meta_path.read_text(encoding="utf-8"))
            photos.append({
                "id": item["id"], "name": item.get("name", "Photo"), "note": item.get("note", ""),
                "mime": item["mime"], "size": image_path.stat().st_size, "uploadedAt": item["uploadedAt"],
                "url": f"/__world/photo-inbox/{item['id']}?t={MIRROR_TOKEN}",
            })
        except (OSError, ValueError, KeyError, TypeError):
            continue
    return sorted(photos, key=lambda p: p.get("uploadedAt", ""), reverse=True)


def list_world_drafts() -> list[dict]:
    if not WORLD_DRAFTS_DIR.is_dir():
        return []
    out = []
    for path in WORLD_DRAFTS_DIR.glob("*.json"):
        if path.is_symlink() or not re.fullmatch(r"[0-9a-f-]{36}\.json", path.name, re.I) or path.stat().st_size > 64 * 1024 * 1024:
            continue
        try:
            draft = json.loads(path.read_text(encoding="utf-8"))
            if draft.get("schema") == WORLD_DRAFT_SCHEMA and draft.get("id") == path.stem and draft.get("versions"):
                out.append(world_draft_summary(draft))
        except (OSError, ValueError, AttributeError):
            continue
    return sorted(out, key=lambda d: d.get("updatedAt") or "", reverse=True)


def revision() -> str:
    stamp = hashlib.sha256()
    stamp.update(MIRROR_TOKEN.encode("ascii"))
    for path in WATCHED:
        stamp.update(str(path).encode())
        try:
            stat = path.stat()
        except FileNotFoundError:
            stamp.update(b"missing")
        else:
            stamp.update(f"{stat.st_size}:{stat.st_mtime_ns}".encode())
    return stamp.hexdigest()[:16]


def script_tag(contents: str) -> str:
    return "<script>\n" + contents.replace("</script", "<\\/script") + "\n</script>\n"


def underlay_from(baseline: str) -> str:
    image = SRC / "plan-underlay.jpg"
    if image.exists():
        data = base64.b64encode(image.read_bytes()).decode("ascii")
        return (
            'var PLAN_UNDERLAY={x0:-25,x1:109.5,y0:-8,y1:71,'
            f'src:"data:image/jpeg;base64,{data}"}};'
        )
    match = re.search(r"var PLAN_UNDERLAY=\{.*?\};", baseline, re.S)
    if not match:
        raise RuntimeError("The v11 baseline does not contain the private plan underlay")
    return match.group(0)


def embedded_three(baseline: str) -> str:
    match = re.search(r"<script>(.*?)</script>", baseline, re.S)
    if not match or "REVISION" not in match.group(1) or "WebGLRenderer" not in match.group(1):
        raise RuntimeError("Could not find the bundled Three.js runtime in the v11 baseline")
    return match.group(1).strip()


def build_register() -> bytes:
    html = (SRC / "sim.html").read_text(encoding="utf-8")
    bridge = (SRC / "sim-bridge.js").read_text(encoding="utf-8")
    close = html.lower().rfind("</body>")
    if close < 0:
        raise RuntimeError("src/sim.html has no closing body tag")
    html = html[:close] + "<script>\n" + bridge + "\n</script>\n" + html[close:]
    return html.encode("utf-8")


def build_page(token: str) -> bytes:
    refresh_world()
    baseline = BASELINE.read_text(encoding="utf-8")
    shell = (SRC / "shell3d.html").read_text(encoding="utf-8")
    if "<!--SCRIPTS-->" not in shell:
        raise RuntimeError("src/shell3d.html has no script insertion point")

    parts = [underlay_from(baseline)]
    parts.extend((SRC / name).read_text(encoding="utf-8") for name in MODULES)
    store3d = (SRC / "store3d.js").read_text(encoding="utf-8")
    injection = "".join((SRC / name).read_text(encoding="utf-8") for name in INLINE_MODULES)
    if store3d.count("/*@CHECKOUT@*/") != 1:
        raise RuntimeError("src/store3d.js must contain one checkout-module insertion point")
    parts.append(store3d.replace("/*@CHECKOUT@*/", injection, 1))
    scripts = script_tag(embedded_three(baseline))
    scripts += script_tag((SRC / "GLTFLoader.js").read_text(encoding="utf-8"))
    scripts += script_tag((SRC / "Reflector.js").read_text(encoding="utf-8"))
    scripts += "".join(script_tag((SRC / name).read_text(encoding="utf-8")) for name in EDITOR_VENDOR)
    scripts += "".join(script_tag(part) for part in parts)
    page = shell.replace("<!--SCRIPTS-->", scripts, 1)
    # Same app UI as the shared server (bay panel, editor, preview), with the local backend (this browser's storage).
    app_ui = (
        "<script>window.LCD_LOCAL=true;window.LCD_LOCAL_MIRROR_TOKEN="
        + json.dumps(MIRROR_TOKEN)
        + ";</script>\n<style>\n"
        + (SRC / "app" / "lcd-shared.css").read_text(encoding="utf-8")
        + "\n</style>\n"
        + script_tag((SRC / "app" / "lcd-shared.js").read_text(encoding="utf-8"))
        + script_tag(MIRROR_SCRIPT.read_text(encoding="utf-8"))
    )
    page = page.replace("</head>", app_ui + "</head>", 1)

    live_reload = f"""<script>
(()=>{{
  const current={json.dumps(token)};
  const poseKey='store23073_pose';
  const resumeKey='lcd_dev_resume';
  window.addEventListener('beforeunload',()=>{{
    try{{
      const ui=window.STORE3D&&window.STORE3D.ui;
      const start=document.getElementById('start');
      if(start&&getComputedStyle(start).display==='none')sessionStorage.setItem(resumeKey,'1');
      else sessionStorage.removeItem(resumeKey);
      if(ui)sessionStorage.setItem(poseKey,JSON.stringify({{p:ui.pos,y:ui.yaw,r:ui.pitch}}));
    }}catch(_){{}}
  }});
  const restore=setInterval(()=>{{
    const go=document.getElementById('go');
    if(!go||go.disabled)return;
    clearInterval(restore);
    if(sessionStorage.getItem(resumeKey)==='1'){{
      sessionStorage.removeItem(resumeKey);
      go.click();
    }}
  }},150);
  setInterval(()=>{{
    if(document.hidden||(window.STORE3D&&window.STORE3D.ui.paused))return;
    const start=document.getElementById('start');
    if(start&&getComputedStyle(start).display==='none')sessionStorage.setItem(resumeKey,'1');
    fetch('/__lcd_revision',{{cache:'no-store'}}).then(r=>r.text()).then(next=>{{if(next&&next!==current)location.reload()}}).catch(()=>{{}});
  }},800);
}})();
</script>"""
    close = page.lower().rfind("</body>")
    if close < 0:
        raise RuntimeError("src/shell3d.html has no closing body tag")
    page = page[:close] + live_reload + "\n" + page[close:]
    return page.encode("utf-8")


class Handler(http.server.BaseHTTPRequestHandler):
    server_version = "LooseChangeDev/1.0"

    def client_request_allowed(self) -> bool:
        host = (self.headers.get("Host") or "").lower()
        if host not in ALLOWED_HOSTS:
            return False
        try:
            client = ipaddress.ip_address(self.client_address[0])
        except ValueError:
            return False
        if client.is_loopback:
            return host in LOCAL_HOSTS
        return bool(LAN_NETWORK and LAN_ADDRESS and client in LAN_NETWORK and host == f"{LAN_ADDRESS}:{PORT}")

    def mirror_request_allowed(self, query: str = "") -> bool:
        if not self.client_request_allowed():
            return False
        origin = self.headers.get("Origin")
        if origin and origin not in {"http://" + allowed for allowed in ALLOWED_HOSTS}:
            return False
        fetch_site = self.headers.get("Sec-Fetch-Site")
        if fetch_site and fetch_site not in ("same-origin", "none"):
            return False
        supplied = self.headers.get("X-LCD-Local-Mirror") or parse_qs(query).get("t", [""])[0]
        return hmac.compare_digest(supplied, MIRROR_TOKEN)

    def local_photo_request_allowed(self, query: str = "") -> bool:
        try:
            if not ipaddress.ip_address(self.client_address[0]).is_loopback:
                return False
        except ValueError:
            return False
        return self.mirror_request_allowed(query)

    def send_mirror_bytes(self, body: bytes, content_type: str, cache: str = "no-store") -> None:
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", cache)
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        self.send_header("Content-Security-Policy", "default-src 'none'; sandbox")
        self.end_headers()
        self.wfile.write(body)

    def send_world_json(self, status: int, payload: dict, attachment: str | None = None) -> None:
        body = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        if attachment:
            self.send_header("Content-Disposition", f'attachment; filename="{attachment}"')
        self.end_headers()
        self.wfile.write(body)

    def send_world_file(self, body: bytes, content_type: str, filename: str) -> None:
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        self.send_header("Content-Disposition", f'attachment; filename="{filename}"')
        self.end_headers()
        self.wfile.write(body)

    def apply_world_edits(self, query: str) -> None:
        """Validate and atomically apply a local Creative Mode edit overlay."""
        if not self.mirror_request_allowed(query):
            self.send_error(403)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.send_error(400)
            return
        if length <= 0 or length > 2 * 1024 * 1024 or self.headers.get_content_type() != "application/json":
            self.send_error(413 if length > 2 * 1024 * 1024 else 400)
            return
        validation_path = None
        replacement_path = None
        try:
            payload = json.loads(self.rfile.read(length))
            if not isinstance(payload, dict):
                raise ValueError("invalid world edit request")
            edits = payload.get("edits")
            if not isinstance(edits, dict) or not isinstance(edits.get("ops"), list) or len(edits["ops"]) > 3000:
                raise ValueError("world edits have an invalid or oversized operation list")
            expected = payload.get("expectedRevision")
            if not isinstance(expected, str) or not re.fullmatch(r"[0-9a-f]{64}", expected):
                raise ValueError("expected world edit revision is required")

            node = world_node_binary()
            if not node:
                raise RuntimeError("A working Node.js runtime is required to apply local world edits.")
            WORLD_DIR.mkdir(parents=True, exist_ok=True)
            fd, validation_path = tempfile.mkstemp(prefix=".world-edits-validate.", suffix=".json", dir=WORLD_DIR)
            with os.fdopen(fd, "w", encoding="utf-8") as output:
                output.write(json.dumps(edits, ensure_ascii=False))
            check = subprocess.run([node, str(ROOT / "tools" / "world_compile.js"), "--validate-edits", validation_path], capture_output=True, text=True, cwd=ROOT)
            if check.returncode != 0:
                self.send_world_json(400, {"ok": False, "error": (check.stderr or "invalid world edits").strip()[:400]})
                return

            target = WORLD_DIR / "world.edits.json"
            serialized = (json.dumps(edits, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
            with WORLD_EDITS_LOCK:
                if target.is_symlink() or not target.is_file():
                    raise RuntimeError("local world edits file is unavailable or unsafe")
                previous = target.read_bytes()
                current = hashlib.sha256(previous).hexdigest()
                if not hmac.compare_digest(expected, current):
                    self.send_world_json(409, {"ok": False, "error": "The local world changed after Creative Mode opened. Reload and apply the edit again.", "editsRevision": current})
                    return
                mode = target.stat().st_mode & 0o777
                fd, replacement_path = tempfile.mkstemp(prefix=".world-edits.", suffix=".tmp", dir=WORLD_DIR)
                with os.fdopen(fd, "wb") as output:
                    os.fchmod(output.fileno(), mode)
                    output.write(serialized)
                    output.flush()
                    os.fsync(output.fileno())
                os.replace(replacement_path, target)
                replacement_path = None
                try:
                    refresh_world()
                except Exception as compile_error:
                    fd, replacement_path = tempfile.mkstemp(prefix=".world-edits-rollback.", suffix=".tmp", dir=WORLD_DIR)
                    with os.fdopen(fd, "wb") as output:
                        os.fchmod(output.fileno(), mode)
                        output.write(previous)
                        output.flush()
                        os.fsync(output.fileno())
                    os.replace(replacement_path, target)
                    replacement_path = None
                    refresh_world()
                    raise RuntimeError("world compilation failed; the previous edits were restored: " + str(compile_error)) from compile_error
                revision = hashlib.sha256(serialized).hexdigest()
            self.send_world_json(200, {"ok": True, "edits": edits, "editsRevision": revision, "opsCount": len(edits["ops"])})
        except ValueError as exc:
            self.send_world_json(400, {"ok": False, "error": str(exc)[:400]})
        except Exception as exc:
            self.send_world_json(500, {"ok": False, "error": str(exc)[:400]})
        finally:
            for path in (validation_path, replacement_path):
                if path:
                    try:
                        Path(path).unlink(missing_ok=True)
                    except OSError:
                        pass

    def save_world_draft(self, query: str) -> None:
        if not self.mirror_request_allowed(query):
            self.send_error(403)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.send_error(400)
            return
        if length <= 0 or length > 2 * 1024 * 1024 or self.headers.get_content_type() != "application/json":
            self.send_error(413 if length > 2 * 1024 * 1024 else 400)
            return
        temporary = None
        try:
            payload = json.loads(self.rfile.read(length))
            if not isinstance(payload, dict):
                raise ValueError("invalid draft")
            edits = payload.get("edits")
            if not isinstance(edits, dict) or not isinstance(edits.get("ops"), list) or len(edits["ops"]) > 3000:
                raise ValueError("draft has an invalid or oversized operation list")
            title = re.sub(r"[\x00-\x1f]", " ", str(payload.get("title") or "Untitled world draft")).strip()[:80] or "Untitled world draft"
            requested_id = payload.get("id")
            if requested_id is not None and not world_draft_path(str(requested_id)):
                raise ValueError("invalid draft id")
            expected = payload.get("expectedRevision")
            if requested_id is not None and (not isinstance(expected, int) or expected < 1):
                raise ValueError("expectedRevision is required when updating a draft")
            if requested_id is None and expected not in (None, 0):
                raise ValueError("new drafts must start at revision zero")

            WORLD_DRAFTS_DIR.mkdir(parents=True, exist_ok=True)
            fd, temporary = tempfile.mkstemp(prefix=".draft-validate.", suffix=".json", dir=WORLD_DRAFTS_DIR)
            with os.fdopen(fd, "w", encoding="utf-8") as output:
                output.write(json.dumps(edits, ensure_ascii=False))
            node = world_node_binary()
            if not node:
                raise RuntimeError("Node.js is required to validate Creative Mode drafts.")
            check = subprocess.run([node, str(ROOT / "tools" / "world_compile.js"), "--validate-edits", temporary], capture_output=True, text=True, cwd=ROOT)
            if check.returncode != 0:
                self.send_world_json(400, {"ok": False, "error": (check.stderr or "invalid world edits").strip()[:400]})
                return

            now = datetime.now(timezone.utc).isoformat()
            with WORLD_DRAFTS_LOCK:
                draft_id = str(requested_id).lower() if requested_id else str(uuid.uuid4())
                target = world_draft_path(draft_id)
                existing = None
                if target.is_file():
                    if target.stat().st_size > 64 * 1024 * 1024:
                        raise ValueError("draft history is too large to update safely")
                    existing = json.loads(target.read_text(encoding="utf-8"))
                    if existing.get("schema") != WORLD_DRAFT_SCHEMA or existing.get("id") != draft_id:
                        raise ValueError("saved draft could not be read")
                    if existing.get("revision") != expected:
                        self.send_world_json(409, {"ok": False, "error": "This draft has a newer revision. Reload it before saving.", "draft": world_draft_summary(existing)})
                        return
                    if len(existing.get("versions", [])) >= 1000:
                        raise ValueError("This draft has reached its 1,000-version limit. Start a new draft to continue.")
                elif requested_id:
                    self.send_world_json(404, {"ok": False, "error": "Draft not found."})
                    return
                elif len(list_world_drafts()) >= 200:
                    raise ValueError("The local draft list has reached its 200-draft limit.")

                version_number = (existing.get("revision", 0) + 1) if existing else 1
                version = {"revision": version_number, "savedAt": now, "ops": edits["ops"]}
                draft = existing or {"schema": WORLD_DRAFT_SCHEMA, "id": draft_id, "createdAt": now, "versions": []}
                draft["title"] = title
                draft["baseRevision"] = edits.get("baseRevision")
                draft["updatedAt"] = now
                draft["revision"] = version_number
                draft["versions"].append(version)
                encoded = (json.dumps(draft, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
                if len(encoded) > 64 * 1024 * 1024:
                    raise ValueError("Draft history exceeds the 64 MB local safety limit.")
                fd, write_temp = tempfile.mkstemp(prefix=".draft-save.", suffix=".tmp", dir=WORLD_DRAFTS_DIR)
                try:
                    with os.fdopen(fd, "wb") as output:
                        os.fchmod(output.fileno(), 0o600)
                        output.write(encoded)
                        output.flush()
                        os.fsync(output.fileno())
                    os.replace(write_temp, target)
                finally:
                    if os.path.exists(write_temp):
                        os.unlink(write_temp)
            self.send_world_json(200, {"ok": True, "draft": world_draft_summary(draft), "edits": edits})
        except (ValueError, json.JSONDecodeError) as exc:
            self.send_world_json(400, {"ok": False, "error": str(exc)[:400]})
        except OSError as exc:
            self.send_world_json(500, {"ok": False, "error": str(exc)[:400]})
        except RuntimeError as exc:
            self.send_world_json(500, {"ok": False, "error": str(exc)[:400]})
        finally:
            if temporary and os.path.exists(temporary):
                os.unlink(temporary)

    def upload_world_texture(self, query: str) -> None:
        if not self.mirror_request_allowed(query):
            self.send_error(403)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.send_error(400)
            return
        if length <= 0 or length > USER_TEX_MAX_BYTES:
            self.send_error(413 if length > USER_TEX_MAX_BYTES else 400)
            return
        data = self.rfile.read(length)
        if data[:8] == b"\x89PNG\r\n\x1a\n":
            extension = "png"
        elif data[:3] == b"\xff\xd8\xff":
            extension = "jpg"
        elif data[:4] == b"RIFF" and data[8:12] == b"WEBP":
            extension = "webp"
        else:
            self.send_error(415)
            return
        raw_name = (parse_qs(query).get("name") or ["texture"])[0]
        stem = re.sub(r"[^A-Za-z0-9_-]+", "-", Path(raw_name).stem).strip("-")[:40] or "texture"
        USER_TEX_DIR.mkdir(parents=True, exist_ok=True)
        index, filename = 1, f"{stem}.{extension}"
        while (USER_TEX_DIR / filename).exists():
            index += 1
            filename = f"{stem}-{index}.{extension}"
        fd, temporary = tempfile.mkstemp(prefix=".texture.", suffix=".tmp", dir=USER_TEX_DIR)
        try:
            with os.fdopen(fd, "wb") as output:
                output.write(data)
                output.flush()
                os.fsync(output.fileno())
            os.replace(temporary, USER_TEX_DIR / filename)
        finally:
            if os.path.exists(temporary):
                os.unlink(temporary)
        self.send_world_json(200, {"ok": True, "url": f"/assets/materials/user/{filename}", "name": filename})

    def store_local_photo(self, query: str) -> None:
        if not self.local_photo_request_allowed(query):
            self.send_error(403)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.send_error(400)
            return
        if length <= 0 or length > LOCAL_PHOTO_MAX_BYTES:
            self.send_error(413 if length > LOCAL_PHOTO_MAX_BYTES else 400)
            return
        mime = self.headers.get_content_type().lower()
        file_type = LOCAL_PHOTO_TYPES.get(mime)
        if not file_type:
            self.send_world_json(415, {"ok": False, "error": "Use a JPEG, PNG, WebP, GIF, AVIF, HEIC, BMP, or TIFF image."})
            return
        temp_path = None
        image_path = None
        metadata_temp = None
        try:
            data = self.rfile.read(length)
            if len(data) != length:
                raise ValueError("The photo upload was incomplete.")
            extension, signature = file_type
            if not signature(data[:32]):
                self.send_world_json(415, {"ok": False, "error": "The selected file does not match its image type."})
                return
            raw_name = unquote(self.headers.get("X-LCD-Photo-Name", "Photo"), errors="replace").replace("\\", "/").split("/")[-1]
            name = re.sub(r"[^A-Za-z0-9 ._()\-]+", "_", re.sub(r"[\x00-\x1f\x7f]", "", raw_name)).strip(" .")[:120] or "Photo"
            note = unquote(self.headers.get("X-LCD-Photo-Note", ""), errors="replace")
            note = re.sub(r"[\x00-\x1f\x7f]", " ", note).strip()[:240]
            root = LOCAL_PHOTO_INBOX_DIR
            if root.is_symlink():
                raise RuntimeError("The local photo inbox path is unsafe.")
            root.mkdir(parents=True, exist_ok=True, mode=0o700)
            os.chmod(root, 0o700)
            photo_id = uuid.uuid4().hex
            uploaded_at = datetime.now(timezone.utc).isoformat()
            stored_name = f"{photo_id}.{extension}"
            metadata = {"id": photo_id, "name": name, "note": note, "mime": mime, "extension": extension, "uploadedAt": uploaded_at, "sha256": hashlib.sha256(data).hexdigest()}
            with LOCAL_PHOTO_INBOX_LOCK:
                fd, temp_path = tempfile.mkstemp(prefix=".photo-upload-", suffix=".tmp", dir=root)
                with os.fdopen(fd, "wb") as output:
                    os.fchmod(output.fileno(), 0o600)
                    output.write(data)
                    output.flush()
                    os.fsync(output.fileno())
                image_path = root / stored_name
                os.replace(temp_path, image_path)
                temp_path = None
                fd, metadata_temp = tempfile.mkstemp(prefix=".photo-meta-", suffix=".tmp", dir=root)
                with os.fdopen(fd, "w", encoding="utf-8") as output:
                    os.fchmod(output.fileno(), 0o600)
                    json.dump(metadata, output, ensure_ascii=False, separators=(",", ":"))
                    output.flush()
                    os.fsync(output.fileno())
                os.replace(metadata_temp, root / f"{photo_id}.json")
                metadata_temp = None
            self.send_world_json(201, {"ok": True, "photo": {
                "id": photo_id, "name": name, "note": note, "mime": mime, "size": len(data), "uploadedAt": uploaded_at,
                "url": f"/__world/photo-inbox/{photo_id}?t={MIRROR_TOKEN}",
            }})
        except ValueError as exc:
            self.send_world_json(400, {"ok": False, "error": str(exc)[:300]})
        except Exception as exc:
            if image_path:
                try: image_path.unlink(missing_ok=True)
                except OSError: pass
            self.send_world_json(500, {"ok": False, "error": str(exc)[:300]})
        finally:
            for path in (temp_path, metadata_temp):
                if path:
                    try: Path(path).unlink(missing_ok=True)
                    except OSError: pass

    def archive_local_photo(self, photo_id: str, query: str) -> None:
        if not self.local_photo_request_allowed(query):
            self.send_error(403)
            return
        found = local_photo_paths(photo_id)
        if not found:
            self.send_world_json(404, {"ok": False, "error": "Photo not found."})
            return
        image_path, metadata_path = found
        root = LOCAL_PHOTO_INBOX_DIR
        trash = root / ".trash"
        try:
            with LOCAL_PHOTO_INBOX_LOCK:
                if trash.is_symlink():
                    raise RuntimeError("The local archive path is unsafe.")
                trash.mkdir(mode=0o700, exist_ok=True)
                archived_image = trash / image_path.name
                archived_metadata = trash / metadata_path.name
                os.replace(image_path, archived_image)
                try:
                    os.replace(metadata_path, archived_metadata)
                except Exception:
                    os.replace(archived_image, image_path)
                    raise
            self.send_world_json(200, {"ok": True, "archived": True})
        except Exception as exc:
            self.send_world_json(500, {"ok": False, "error": str(exc)[:300]})

    def do_GET(self) -> None:  # noqa: N802 - stdlib handler API
        if not self.client_request_allowed():
            self.send_error(403)
            return
        parsed = urlparse(self.path)
        path = parsed.path
        try:
            if path == "/__lcd_local_mirror/manifest.json":
                if not self.mirror_request_allowed(parsed.query):
                    self.send_error(403)
                    return
                manifest = MIRROR_DIR / "manifest.json"
                if not manifest.is_file() or manifest.stat().st_size > 16 * 1024 * 1024:
                    self.send_error(404)
                    return
                self.send_mirror_bytes(manifest.read_bytes(), "application/json; charset=utf-8")
                return
            image_match = re.fullmatch(r"/__lcd_local_mirror/images/([0-9a-f]{64})\.(webp|jpg|png)", path)
            if image_match:
                if not self.mirror_request_allowed(parsed.query):
                    self.send_error(403)
                    return
                digest, extension = image_match.groups()
                image_root = (MIRROR_DIR / "images").resolve()
                image = (image_root / f"{digest}.{extension}").resolve()
                if image.parent != image_root or not image.is_file():
                    self.send_error(404)
                    return
                mime = {"webp": "image/webp", "jpg": "image/jpeg", "png": "image/png"}[extension]
                self.send_mirror_bytes(image.read_bytes(), mime, "private, max-age=3600, immutable")
                return
            if path == "/__world/photo-inbox":
                if not self.local_photo_request_allowed(parsed.query):
                    self.send_error(403)
                    return
                self.send_world_json(200, {"photos": list_local_photos()})
                return
            local_photo_match = re.fullmatch(r"/__world/photo-inbox/([0-9a-f]{32})", path)
            if local_photo_match:
                if not self.local_photo_request_allowed(parsed.query):
                    self.send_error(403)
                    return
                found = local_photo_paths(local_photo_match.group(1))
                if not found:
                    self.send_error(404)
                    return
                image, metadata_path = found
                metadata = json.loads(metadata_path.read_text(encoding="utf-8"))
                body = image.read_bytes()
                self.send_response(200)
                self.send_header("Content-Type", metadata["mime"])
                self.send_header("Content-Length", str(len(body)))
                self.send_header("Cache-Control", "no-store")
                self.send_header("X-Content-Type-Options", "nosniff")
                self.send_header("Cross-Origin-Resource-Policy", "same-origin")
                self.send_header("Content-Security-Policy", "default-src 'none'; sandbox")
                self.end_headers()
                self.wfile.write(body)
                return
            if path == "/__world/doc":
                if not self.mirror_request_allowed(parsed.query):
                    self.send_error(403)
                    return
                edits_raw = (WORLD_DIR / "world.edits.json").read_bytes()
                self.send_world_json(200, {
                    "base": json.loads((WORLD_DIR / "world.base.json").read_text(encoding="utf-8")),
                    "edits": json.loads(edits_raw),
                    "editsRevision": hashlib.sha256(edits_raw).hexdigest(),
                })
                return
            if path == "/__world/textures":
                if not self.mirror_request_allowed(parsed.query):
                    self.send_error(403)
                    return
                self.send_world_json(200, {"textures": list_textures()})
                return
            if path == "/__world/drafts":
                if not self.mirror_request_allowed(parsed.query):
                    self.send_error(403)
                    return
                query = parse_qs(parsed.query)
                draft_id = (query.get("id") or [""])[0]
                if not draft_id:
                    self.send_world_json(200, {"drafts": list_world_drafts()})
                    return
                draft_path = world_draft_path(draft_id)
                if not draft_path:
                    self.send_world_json(400, {"error": "Invalid draft id."})
                    return
                if draft_path.is_symlink() or not draft_path.is_file() or draft_path.stat().st_size > 64 * 1024 * 1024:
                    self.send_world_json(404, {"error": "Draft not found."})
                    return
                draft = json.loads(draft_path.read_text(encoding="utf-8"))
                if draft.get("schema") != WORLD_DRAFT_SCHEMA or draft.get("id") != draft_id.lower():
                    self.send_world_json(404, {"error": "Draft not found."})
                    return
                versions = draft.get("versions") or []
                wanted = (query.get("revision") or [""])[0]
                if wanted:
                    if not wanted.isdigit():
                        self.send_world_json(400, {"error": "Invalid draft revision."})
                        return
                    version = next((v for v in versions if v.get("revision") == int(wanted)), None)
                else:
                    version = versions[-1] if versions else None
                if not version:
                    self.send_world_json(404, {"error": "Draft version not found."})
                    return
                self.send_world_json(200, {
                    "draft": world_draft_summary(draft),
                    "selectedRevision": version["revision"],
                    "edits": {"schema": "lcd.world.edits/1", "baseRevision": draft["baseRevision"], "ops": version["ops"]},
                })
                return
            if path == "/__world/export":
                if not self.mirror_request_allowed(parsed.query):
                    self.send_error(403)
                    return
                query = parse_qs(parsed.query)
                draft_id = (query.get("id") or [""])[0]
                draft_path = world_draft_path(draft_id)
                if not draft_path or draft_path.is_symlink() or not draft_path.is_file() or draft_path.stat().st_size > 64 * 1024 * 1024:
                    self.send_world_json(404, {"error": "Draft not found."})
                    return
                draft = json.loads(draft_path.read_text(encoding="utf-8"))
                if draft.get("schema") != WORLD_DRAFT_SCHEMA or draft.get("id") != draft_id.lower():
                    self.send_world_json(404, {"error": "Draft not found."})
                    return
                wanted = (query.get("revision") or [""])[0]
                versions = draft.get("versions") or []
                version = next((v for v in versions if v.get("revision") == int(wanted)), None) if wanted.isdigit() else None
                if not version:
                    self.send_world_json(404, {"error": "Draft version not found."})
                    return
                handoff = {"schema": "lcd.world.edits/1", "baseRevision": draft["baseRevision"], "ops": version["ops"]}
                texture_names = set()
                def collect_textures(value: object) -> None:
                    if isinstance(value, dict):
                        for child in value.values(): collect_textures(child)
                    elif isinstance(value, list):
                        for child in value: collect_textures(child)
                    elif isinstance(value, str):
                        match = re.fullmatch(r"/assets/materials/user/([A-Za-z0-9_-]{1,80}\.(?:jpg|png|webp))", value, re.I)
                        if match: texture_names.add(match.group(1))
                collect_textures(handoff)
                missing = [name for name in texture_names if (USER_TEX_DIR / name).is_symlink() or not (USER_TEX_DIR / name).is_file() or (USER_TEX_DIR / name).resolve().parent != USER_TEX_DIR.resolve()]
                if missing:
                    self.send_world_json(409, {"error": "A texture referenced by this draft is missing: " + ", ".join(sorted(missing))})
                    return
                package = io.BytesIO()
                with zipfile.ZipFile(package, "w", compression=zipfile.ZIP_DEFLATED) as bundle:
                    bundle.writestr("world.edits.json", json.dumps(handoff, ensure_ascii=False, indent=2) + "\n")
                    bundle.writestr("HANDOFF-README.txt", "Loose Change Depot · store 23073\n\nReview world.edits.json against the current world.base.json before applying it. Copy the JSON to world/store-23073/world.edits.json after approval. Copy the files in textures/ to world/store-23073/textures/. Then run node tools/world_compile.js and follow the normal reviewed release process.\n")
                    for name in sorted(texture_names):
                        bundle.write(USER_TEX_DIR / name, "textures/" + name)
                self.send_world_file(package.getvalue(), "application/zip", f"world-handoff-23073-{draft_id[:8]}-r{version['revision']}.zip")
                return
            if path == "/__lcd_revision":
                body = revision().encode("ascii")
                content_type = "text/plain; charset=utf-8"
            elif path == "/sw.js":
                body = (SRC / "app" / "sw.js").read_text(encoding="utf-8").replace("__BUILD__", revision()).encode("utf-8")
                content_type = "application/javascript; charset=utf-8"
            elif path in ("/register/", "/register/index.html"):
                body = build_register()
                content_type = "text/html; charset=utf-8"
            elif path == "/assets/babycare-package-atlas.jpg":
                body = (SRC / "babycare-package-atlas.jpg").read_bytes()
                content_type = "image/jpeg"
            elif path == "/assets/bread-package-atlas.png":
                body = (SRC / "bread-package-atlas.png").read_bytes()
                content_type = "image/png"
            elif path == "/assets/product-hero-atlas.jpg":
                body = (SRC / "assets" / "product-hero-atlas.jpg").read_bytes()
                content_type = "image/jpeg"
            elif path.startswith("/assets/brand/"):
                relative = Path(path.removeprefix("/assets/brand/"))
                asset = (SRC / "assets" / "brand" / relative).resolve()
                if relative.is_absolute() or ".." in relative.parts or not asset.is_file() or asset.suffix.lower() not in (".png", ".gif"):
                    self.send_error(404)
                    return
                body = asset.read_bytes()
                content_type = {".gif": "image/gif", ".png": "image/png"}[asset.suffix.lower()]
            elif path.startswith("/assets/bay-imagery/"):
                relative = Path(path.removeprefix("/assets/bay-imagery/"))
                image = (SRC / "assets" / "bay-imagery" / relative).resolve()
                if relative.is_absolute() or ".." in relative.parts or not image.is_file() or image.suffix.lower() not in (".jpg", ".png", ".webp", ".json"):
                    self.send_error(404)
                    return
                body = image.read_bytes()
                content_type = {".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".json": "application/json"}[image.suffix.lower()]
            elif path.startswith("/assets/materials/"):
                relative = Path(path.removeprefix("/assets/materials/"))
                root = SRC / "assets" / "materials"
                if relative.parts[:1] == ("user",):
                    root = USER_TEX_DIR
                    relative = Path(*relative.parts[1:]) if len(relative.parts) > 1 else Path("_")
                texture = (root / relative).resolve()
                if relative.is_absolute() or ".." in relative.parts or root.resolve() not in texture.parents or not texture.is_file() or texture.suffix.lower() not in (".jpg", ".png", ".webp", ".mp4"):
                    self.send_error(404)
                    return
                body = texture.read_bytes()
                content_type = {".png": "image/png", ".webp": "image/webp", ".mp4": "video/mp4"}.get(texture.suffix.lower(), "image/jpeg")
            elif path.startswith("/assets/models/"):
                relative = Path(path.removeprefix("/assets/models/"))
                model = (SRC / "models" / relative).resolve()
                if relative.is_absolute() or ".." in relative.parts or not model.is_file() or model.suffix != ".glb":
                    self.send_error(404)
                    return
                body = model.read_bytes()
                content_type = "model/gltf-binary"
            elif path in ("/", "/index.html"):
                token = revision()
                body = build_page(token)
                content_type = "text/html; charset=utf-8"
            else:
                self.send_error(404)
                return
        except Exception as exc:  # Keep the server alive while a file is being edited.
            body = ("Preview build error: " + str(exc)).encode("utf-8", errors="replace")
            content_type = "text/plain; charset=utf-8"
            self.send_response(500)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)
            return

        response_status = 200
        content_range = None
        if content_type == "video/mp4":
            range_header = self.headers.get("Range")
            if range_header:
                match = re.fullmatch(r"bytes=(\d*)-(\d*)", range_header.strip())
                total = len(body)
                if not match or (not match.group(1) and not match.group(2)):
                    self.send_error(416, "Invalid byte range")
                    return
                if match.group(1):
                    range_start = int(match.group(1))
                    range_end = int(match.group(2)) if match.group(2) else total - 1
                else:
                    suffix_length = int(match.group(2))
                    range_start = max(0, total - suffix_length)
                    range_end = total - 1
                if range_start >= total or range_end < range_start:
                    self.send_response(416)
                    self.send_header("Content-Range", f"bytes */{total}")
                    self.send_header("Content-Length", "0")
                    self.end_headers()
                    return
                range_end = min(range_end, total - 1)
                body = body[range_start:range_end + 1]
                response_status = 206
                content_range = f"bytes {range_start}-{range_end}/{total}"

        self.send_response(response_status)
        self.send_header("Content-Type", content_type)
        if content_type == "video/mp4":
            self.send_header("Accept-Ranges", "bytes")
        if content_range:
            self.send_header("Content-Range", content_range)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self) -> None:  # noqa: N802 - stdlib handler API
        if not self.client_request_allowed():
            self.send_error(403)
            return
        parsed = urlparse(self.path)
        if parsed.path == "/__world/photo-inbox":
            self.store_local_photo(parsed.query)
            return
        if parsed.path == "/__world/apply":
            self.apply_world_edits(parsed.query)
            return
        if parsed.path == "/__world/drafts":
            self.save_world_draft(parsed.query)
            return
        if parsed.path == "/__world/texture":
            self.upload_world_texture(parsed.query)
            return
        if parsed.path != "/__lcd_local_mirror/overrides":
            self.send_error(404)
            return
        if not self.mirror_request_allowed(parsed.query):
            self.send_error(403)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.send_error(400)
            return
        if length < 0 or length > 64 * 1024 or self.headers.get_content_type() != "application/json":
            self.send_error(413 if length > 64 * 1024 else 400)
            return
        temporary = None
        try:
            payload = json.loads(self.rfile.read(length))
            ids = payload.get("ids") if isinstance(payload, dict) else None
            hidden_ids = payload.get("hiddenIds", []) if isinstance(payload, dict) else None
            valid_ids = lambda values: isinstance(values, list) and len(values) <= 1000 and all(isinstance(item, str) and re.fullmatch(r"[A-Za-z0-9_-]{1,64}", item) for item in values)
            if not valid_ids(ids) or not valid_ids(hidden_ids):
                raise ValueError("invalid override inventory")
            body = json.dumps({"schemaVersion": 1, "updatedAt": datetime.now(timezone.utc).isoformat(), "ids": sorted(set(ids)), "hiddenIds": sorted(set(hidden_ids))}, separators=(",", ":")).encode("utf-8")
            MIRROR_DIR.mkdir(parents=True, exist_ok=True, mode=0o700)
            os.chmod(MIRROR_DIR, 0o700)
            fd, temporary = tempfile.mkstemp(prefix=".browser-overrides.", suffix=".tmp", dir=MIRROR_DIR)
            with os.fdopen(fd, "wb") as output:
                os.fchmod(output.fileno(), 0o600)
                output.write(body)
                output.flush()
                os.fsync(output.fileno())
            os.replace(temporary, MIRROR_DIR / "browser-overrides.json")
        except (ValueError, json.JSONDecodeError):
            self.send_error(400)
            return
        except OSError:
            self.send_error(500)
            return
        finally:
            if temporary:
                try:
                    Path(temporary).unlink()
                except FileNotFoundError:
                    pass
        self.send_response(204)
        self.send_header("Cache-Control", "no-store")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        self.end_headers()

    def do_DELETE(self) -> None:  # noqa: N802 - stdlib handler API
        if not self.client_request_allowed():
            self.send_error(403)
            return
        parsed = urlparse(self.path)
        match = re.fullmatch(r"/__world/photo-inbox/([0-9a-f]{32})", parsed.path)
        if not match:
            self.send_error(404)
            return
        self.archive_local_photo(match.group(1), parsed.query)

    def log_message(self, format: str, *args: object) -> None:
        message = re.sub(r"([?&]t=)[^&\s]+", r"\1[redacted]", format % args)
        print(f"[{self.log_date_time_string()}] {message}")


class LocalServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def configure_lan(interface: str) -> None:
    global HOST, LAN_ADDRESS, LAN_NETWORK
    result = subprocess.run(
        ["/sbin/ifconfig", interface], check=True, capture_output=True, text=True
    )
    match = re.search(r"\binet ([0-9.]+) netmask 0x([0-9a-fA-F]+)", result.stdout)
    if not match:
        raise RuntimeError(f"Could not find an IPv4 subnet on interface {interface}.")
    LAN_ADDRESS = ipaddress.IPv4Address(match.group(1))
    netmask = ipaddress.IPv4Address(int(match.group(2), 16))
    LAN_NETWORK = ipaddress.IPv4Network(f"{LAN_ADDRESS}/{netmask}", strict=False)
    if LAN_NETWORK.prefixlen < 16:
        raise RuntimeError(f"Refusing to expose the local preview to broad subnet {LAN_NETWORK}.")
    HOST = "0.0.0.0"
    ALLOWED_HOSTS.add(f"{LAN_ADDRESS}:{PORT}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Serve the private Loose Change Depot local preview.")
    parser.add_argument("--lan", action="store_true", help="Allow access only from the selected Wi-Fi subnet.")
    parser.add_argument("--interface", default="en0", help="Wi-Fi interface used with --lan (default: en0).")
    parser.add_argument("--port", type=parse_port, default=PORT, help=f"Local preview port (default: {PORT}).")
    args = parser.parse_args()
    PORT = args.port
    LOCAL_HOSTS.clear()
    LOCAL_HOSTS.update({f"127.0.0.1:{PORT}", f"localhost:{PORT}"})
    ALLOWED_HOSTS.clear()
    ALLOWED_HOSTS.update(LOCAL_HOSTS)
    if args.lan:
        configure_lan(args.interface)
    # Fail before serving if required source/baseline inputs are absent.
    page = build_page(revision())
    with LocalServer((HOST, PORT), Handler) as server:
        print(f"Loose Change Depot local preview: http://127.0.0.1:{PORT}/")
        if LAN_ADDRESS:
            print(f"Same-Wi-Fi preview: http://{LAN_ADDRESS}:{PORT}/?touch=1&quality=high")
        print(f"Built initial page in memory ({len(page):,} bytes); Ctrl-C to stop.")
        server.serve_forever(poll_interval=0.5)
