#!/usr/bin/env python3
"""Capture and validate Galaxy/Normal rendering without invoking world refresh/build."""

from __future__ import annotations

import argparse
import asyncio
import hashlib
import json
import os
import shutil
import subprocess
import sys
import threading
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from urllib.parse import urlsplit

from PIL import Image, ImageChops, ImageStat
from playwright.async_api import async_playwright


ROOT = Path(__file__).resolve().parents[1]
DEFAULT_OUTPUT = ROOT / "work" / "galaxy-baseline"
CHROME_DEFAULT = Path("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
QUALITY_STATES = ("high", "advanced")
SKY_STATES = ("clouds", "galaxy")
SAMPLE_SECONDS = 1.5
MOBILE_SAMPLE_SECONDS = 1.5


def load_poses() -> list[dict[str, Any]]:
    return json.loads((ROOT / "tests" / "galaxy_validation" / "poses.json").read_text())["views"]


def git_value(*args: str) -> str:
    try:
        return subprocess.check_output(["git", *args], cwd=ROOT, text=True, stderr=subprocess.DEVNULL).strip()
    except (OSError, subprocess.CalledProcessError):
        return "unavailable"


def create_run_dir(output_root: Path, phase: str) -> Path:
    output_root.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    run_dir = output_root / f"{phase}-{stamp}-{uuid.uuid4().hex[:8]}"
    run_dir.mkdir()
    (run_dir / "captures").mkdir()
    return run_dir


class ReadOnlyPreview:
    """Serve the local preview in-process with world compilation and writes blocked."""

    def __init__(self) -> None:
        sys.path.insert(0, str(ROOT))
        import dev_server

        self.app = dev_server
        self.refresh_hook_calls = 0

        def no_world_compile() -> None:
            self.refresh_hook_calls += 1

        self.app.refresh_world = no_world_compile
        base_handler = self.app.Handler

        class ReadOnlyHandler(base_handler):
            def log_message(self, format: str, *args: object) -> None:  # noqa: A002,N802 - stdlib API
                return

            def do_POST(self) -> None:  # noqa: N802 - stdlib API
                self.send_error(405, "Galaxy validation preview is read-only")

            def do_PUT(self) -> None:  # noqa: N802 - stdlib API
                self.send_error(405, "Galaxy validation preview is read-only")

            def do_DELETE(self) -> None:  # noqa: N802 - stdlib API
                self.send_error(405, "Galaxy validation preview is read-only")

        self.app.PORT = 0
        self.server = self.app.LocalServer(("127.0.0.1", 0), ReadOnlyHandler)
        self.port = int(self.server.server_address[1])
        host = f"127.0.0.1:{self.port}"
        self.app.PORT = self.port
        self.app.LOCAL_HOSTS.clear()
        self.app.LOCAL_HOSTS.update({host, f"localhost:{self.port}"})
        self.app.ALLOWED_HOSTS.clear()
        self.app.ALLOWED_HOSTS.update(self.app.LOCAL_HOSTS)
        self.url = f"http://127.0.0.1:{self.port}/"
        self.thread = threading.Thread(target=self.server.serve_forever, kwargs={"poll_interval": 0.25}, daemon=True)

    def __enter__(self) -> "ReadOnlyPreview":
        self.thread.start()
        return self

    def __exit__(self, *_: object) -> None:
        self.server.shutdown()
        self.server.server_close()
        self.thread.join(timeout=3)


SHADER_DIAGNOSTICS = r"""
(() => {
  window.__galaxyShaderDiagnostics = { errors: [], logs: [] };
  window.__galaxyRenderProbe = window.__galaxyRenderProbe || { calls: 0, frameCalls: [], pmremWork: 0, renderSupported: false, pmremSupported: false };
  const seen = new Set();
  for (const name of ['WebGLRenderingContext', 'WebGL2RenderingContext']) {
    const C = window[name];
    if (!C || !C.prototype || seen.has(C.prototype)) continue;
    seen.add(C.prototype);
    const proto = C.prototype;
    if (proto.getShaderInfoLog) {
      const original = proto.getShaderInfoLog;
      proto.getShaderInfoLog = function (shader) {
        const log = original.call(this, shader) || '';
        if (log) {
          window.__galaxyShaderDiagnostics.logs.push(log);
          try { if (!this.getShaderParameter(shader, this.COMPILE_STATUS)) window.__galaxyShaderDiagnostics.errors.push(log); } catch (_) {}
        }
        return log;
      };
    }
    if (proto.getProgramInfoLog) {
      const original = proto.getProgramInfoLog;
      proto.getProgramInfoLog = function (program) {
        const log = original.call(this, program) || '';
        if (log) {
          window.__galaxyShaderDiagnostics.logs.push(log);
          try { if (!this.getProgramParameter(program, this.LINK_STATUS)) window.__galaxyShaderDiagnostics.errors.push(log); } catch (_) {}
        }
        return log;
      };
    }
  }
})();
"""


RENDER_PROBE = r"""
(() => {
  const probe = window.__galaxyRenderProbe || (window.__galaxyRenderProbe = { calls: 0, frameCalls: [], pmremWork: 0, renderSupported: false, pmremSupported: false });
  if (window.THREE && THREE.PMREMGenerator && THREE.PMREMGenerator.prototype) {
    const proto = THREE.PMREMGenerator.prototype;
    let wrappedAny = false;
    for (const name of ['compileEquirectangularShader', 'fromEquirectangular', 'fromScene']) {
      const original = proto[name];
      if (typeof original !== 'function' || original.__galaxyWrapped) continue;
      const wrapped = function () { probe.pmremWork++; return original.apply(this, arguments); };
      wrapped.__galaxyWrapped = true;
      proto[name] = wrapped;
      wrappedAny = true;
    }
    probe.pmremSupported = wrappedAny || typeof proto.fromEquirectangular === 'function';
  }
  let last = probe.calls;
  const tick = () => {
    const count = probe.calls - last;
    if (count > 0) probe.frameCalls.push(count);
    last = probe.calls;
    requestAnimationFrame(tick);
  };
  probe.reset = () => { probe.calls = 0; probe.frameCalls = []; probe.pmremWork = 0; last = 0; };
  requestAnimationFrame(tick);
})();
"""


TEXTURE_ESTIMATE = r"""
(() => {
  const scene = STORE3D._scene(), seen = new Set(), geometries = new Set();
  const sceneGraph = { meshCount: 0, visibleMeshCount: 0, geometryTriangles: 0 };
  const refs = [];
  const add = (value) => {
    if (!value) return;
    if (Array.isArray(value)) { value.forEach(add); return; }
    if (value.isTexture) { if (!seen.has(value)) { seen.add(value); refs.push(value); } return; }
    if (value.value && value.value.isTexture) add(value.value);
  };
  const addMaterial = (material) => {
    for (const key of Object.keys(material || {})) add(material[key]);
    if (material && material.uniforms) add(material.uniforms);
  };
  scene.traverse((object) => {
    if (object.isMesh && object.geometry) {
      sceneGraph.meshCount++;
      if (object.visible) sceneGraph.visibleMeshCount++;
      geometries.add(object.geometry);
    }
    if (!object.material) return;
    (Array.isArray(object.material) ? object.material : [object.material]).forEach(addMaterial);
  });
  geometries.forEach((geometry) => {
    const count = geometry.index ? geometry.index.count : (geometry.attributes.position && geometry.attributes.position.count) || 0;
    sceneGraph.geometryTriangles += Math.floor(count / 3);
  });
  sceneGraph.uniqueGeometryCount = geometries.size;
  add(scene.background); add(scene.environment);
  let estimatedBytes = 0, known = 0;
  const details = refs.map((texture) => {
    let image = texture.image || (texture.source && texture.source.data) || null;
    if (Array.isArray(image)) image = image[0];
    const width = image && (image.videoWidth || image.naturalWidth || image.width || (image.data && image.width)) || 0;
    const height = image && (image.videoHeight || image.naturalHeight || image.height) || 0;
    const cubeFaces = texture.isCubeTexture ? 6 : 1;
    const channels = texture.format === THREE.RGBAFormat ? 4 : texture.format === THREE.RGBFormat ? 3 : 4;
    const mipFactor = texture.generateMipmaps && texture.minFilter !== THREE.NearestFilter && texture.minFilter !== THREE.LinearFilter ? 4 / 3 : 1;
    const bytes = width && height ? Math.ceil(width * height * channels * cubeFaces * mipFactor) : null;
    if (bytes != null) { estimatedBytes += bytes; known++; }
    return { name: texture.name || '', width, height, cubeFaces, estimatedBytes: bytes };
  });
  const canvas = document.querySelector('#c');
  const renderer = STORE3D._renderer ? STORE3D._renderer() : null;
  const gl = canvas && (canvas.getContext('webgl2') || canvas.getContext('webgl'));
  let gpu = null;
  try {
    const ext = gl && gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) gpu = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
  } catch (_) {}
  return {
    estimatedBytes,
    estimatedMiB: +(estimatedBytes / 1048576).toFixed(2),
    estimatedTextureCount: refs.length,
    estimatedTexturesWithKnownDimensions: known,
    sceneGraph,
    details,
    resolution: canvas ? { cssWidth: canvas.clientWidth, cssHeight: canvas.clientHeight, width: canvas.width, height: canvas.height, devicePixelRatio: window.devicePixelRatio } : null,
    gpu
  };
})()
"""


SCENE_GRAPH = r"""
() => {
  const geometries=new Map();let meshCount=0;
  STORE3D._scene().traverse(o=>{
    if(!o.isMesh||!o.geometry)return;
    meshCount++;geometries.set(o.geometry.uuid,o.geometry);
  });
  let geometryTriangles=0;
  geometries.forEach(g=>{geometryTriangles+=Math.floor((g.index?g.index.count:(g.attributes.position&&g.attributes.position.count||0))/3)});
  return {meshCount,uniqueGeometryCount:geometries.size,geometryTriangles,renderer:STORE3D.info()};
}
"""


def init_script(quality: str, sky: str, battery: bool = False) -> str:
    settings = {
        "quality": quality,
        "skyType": sky,
        "fps": 60,
        "res": "100",
        "battery": battery,
        "tags": True,
        "extDetail": True,
        "bob": False,
        "steps": False,
        "sound": False,
        "ambience": False,
        "volume": 0,
    }
    encoded = json.dumps(json.dumps(settings))
    return f"""
      localStorage.setItem('store23073_settings', {encoded});
      localStorage.setItem('store23073_quality_default_v5', '1');
      localStorage.setItem('store23073_ftue_done_v2', '1');
      localStorage.setItem('lcd_hud_preference', 'show');
    """


async def open_sim(browser: Any, url: str, quality: str = "high", sky: str = "clouds", mobile: bool = False, battery: bool = False, block_galaxy: bool = False) -> tuple[Any, Any, dict[str, Any]]:
    viewport = {"width": 844, "height": 390} if mobile else {"width": 1280, "height": 800}
    context = await browser.new_context(
        viewport=viewport,
        device_scale_factor=2 if mobile else 1,
        is_mobile=mobile,
        has_touch=mobile,
    )
    page = await context.new_page()
    diagnostics: dict[str, Any] = {"consoleErrors": [], "pageErrors": [], "requestFailures": [], "renderProbeSetup": None}
    page.on("console", lambda msg: diagnostics["consoleErrors"].append(msg.text) if msg.type == "error" and "favicon.ico" not in msg.text else None)
    page.on("pageerror", lambda error: diagnostics["pageErrors"].append(str(error)))
    page.on("requestfailed", lambda request: diagnostics["requestFailures"].append({"url": request.url, "error": request.failure}))

    async def instrument_renderer(route: Any) -> None:
        request = route.request
        parsed = urlsplit(request.url)
        if request.resource_type != "document" or parsed.path != "/":
            await route.continue_()
            return
        response = await route.fetch()
        html = await response.text()
        three_ref = html.find("WebGLRenderer")
        script_end = html.find("</script>", three_ref) if three_ref >= 0 else -1
        if script_end < 0:
            diagnostics["renderProbeSetup"] = "Three.js bundle marker not found in preview document"
            await route.fulfill(response=response, body=html)
            return
        injection = r"""<script>
          (() => {
            const probe=window.__galaxyRenderProbe;
            const THREE=window.THREE, Target=THREE&&THREE.WebGLRenderer;
            if (!probe||!Target||Target.__galaxyInstrumented) return;
            const Wrapped=new Proxy(Target,{construct(target,args){
              const renderer=Reflect.construct(target,args,target), original=renderer.render;
              if(typeof original==='function'){
                renderer.render=function(){probe.calls++;return original.apply(this,arguments)};
                probe.renderSupported=true;
              }
              return renderer;
            }});
            Object.defineProperty(Wrapped,'__galaxyInstrumented',{value:true});
            THREE.WebGLRenderer=Wrapped;
          })();
        </script>"""
        html = html[:script_end + len("</script>")] + injection + html[script_end + len("</script>"):]
        diagnostics["renderProbeSetup"] = "constructor wrapped before STORE3D initialization"
        await route.fulfill(response=response, body=html)

    await context.route("**/*", instrument_renderer)
    await page.add_init_script(init_script(quality, sky, battery))
    await page.add_init_script(SHADER_DIAGNOSTICS)
    if block_galaxy:
        async def fail_galaxy(route: Any) -> None:
            await route.fulfill(status=503, content_type="text/plain", body="intentional Galaxy sky failure test")
        await page.route("**/open-air-sky-galaxy.jpg", fail_galaxy)
    await page.goto(url + f"?quality={quality}&tutorial=0", wait_until="domcontentloaded", timeout=90000)
    await page.wait_for_function("window.STORE3D && STORE3D.ready() === true", timeout=180000, polling=200)
    await page.locator("#go").click(timeout=30000)
    await page.evaluate("document.exitPointerLock && document.exitPointerLock()")
    await page.add_style_tag(content="#look{display:none!important}")
    await page.wait_for_function("window.STORE3D && STORE3D.info() && STORE3D.info().calls > 0", timeout=60000, polling=100)
    await page.wait_for_timeout(450)
    return context, page, diagnostics


async def wait_for_sky(page: Any, sky: str, timeout_ms: int = 25000) -> dict[str, Any]:
    await page.evaluate("(id) => STORE3D.setSkyType(id)", sky)
    await page.wait_for_function(
        "(id) => { const s=STORE3D._scene(), t=s && s.background, i=t && (t.image || (t.source && t.source.data)); const u=i && (i.currentSrc || i.src || i.currentTime != null && i.currentSrc); return !!u && (id==='galaxy' ? String(u).includes('galaxy') : !String(u).includes('galaxy')); }",
        arg=sky,
        timeout=timeout_ms,
        polling=100,
    )
    return await page.evaluate("""() => {
      const s=STORE3D._scene(), t=s&&s.background, i=t&&(t.image||(t.source&&t.source.data));
      return { id: STORE3D.ui._openSkyId || null, source: i&&(i.currentSrc||i.src)||null, loading: STORE3D.ui._skyLoadingId||null, notice: STORE3D.ui._skyNotice||'' };
    }""")


async def install_probe(page: Any) -> None:
    await page.evaluate(RENDER_PROBE)


async def wait_for_scene_stable(page: Any, timeout_ms: int = 20000) -> None:
    await page.wait_for_function("""() => {
      const scene=STORE3D._scene(),geometryIds=new Set();let meshes=0;
      scene.traverse(o=>{if(!o.isMesh||!o.geometry)return;meshes++;geometryIds.add(o.geometry.uuid)});
      const key=JSON.stringify([meshes,geometryIds.size,[...geometryIds].sort()]);
      const prev=window.__galaxySceneStability||{key:'',n:0};
      if(prev.key===key)prev.n++;else{prev.key=key;prev.n=0}
      window.__galaxySceneStability=prev;
      return prev.n>=5;
    }""", timeout=timeout_ms, polling=200)


async def sky_geometry_consistency(page: Any, quality: str) -> dict[str, Any]:
    await page.evaluate("STORE3D.teleport(43.25, 29, 0, 0)")
    await wait_for_sky(page, "clouds")
    await wait_for_scene_stable(page)
    clouds = await page.evaluate(SCENE_GRAPH)
    await wait_for_sky(page, "galaxy")
    await wait_for_scene_stable(page)
    galaxy = await page.evaluate(SCENE_GRAPH)
    equal = all(clouds[key] == galaxy[key] for key in ("meshCount", "uniqueGeometryCount", "geometryTriangles"))
    return test_result(f"{quality.title()} Normal/Galaxy scene geometry consistency", equal,
                       {"quality": await page.evaluate("STORE3D.quality()"), "clouds": clouds, "galaxy": galaxy})


async def measure_frame(page: Any, seconds: float) -> dict[str, Any]:
    await page.evaluate("window.__galaxyRenderProbe && window.__galaxyRenderProbe.reset()")
    await page.evaluate("""() => {
      const p=window.__galaxyFrameTimeProbe={times:[],last:0,started:performance.now(),running:true};
      const tick=(t)=>{if(!p.running)return;if(p.last)p.times.push(t-p.last);p.last=t;requestAnimationFrame(tick)};
      requestAnimationFrame(tick);
    }""")
    started = await page.evaluate("STORE3D.profileStart()")
    if not started or not started.get("started"):
        return {"error": (started or {}).get("reason", "profile did not start"), "profileStart": started}
    await page.wait_for_timeout(max(100, round(seconds * 1000)))
    await page.evaluate("() => { const p=window.__galaxyFrameTimeProbe; p.running=false; p.stopped=performance.now(); }")
    # Let timer queries complete before STORE3D.profileStop polls the extension.
    await page.wait_for_timeout(250)
    profile = await page.evaluate("STORE3D.profileStop()")
    raf = await page.evaluate("""() => {
      const p=window.__galaxyFrameTimeProbe||{times:[],started:performance.now()};
      const s=p.times.filter(x=>Number.isFinite(x)&&x>0).sort((a,b)=>a-b);
      const percentile=q=>s.length?+s[Math.floor((s.length-1)*q)].toFixed(2):null;
      const mean=s.length?+(s.reduce((a,b)=>a+b,0)/s.length).toFixed(2):null;
      return {n:s.length,mean,median:percentile(.5),p95:percentile(.95),max:s.length?+s[s.length-1].toFixed(2):null,
        elapsedMs:+((p.stopped||performance.now())-p.started).toFixed(1)};
    }""")
    state = await page.evaluate(TEXTURE_ESTIMATE)
    probe = await page.evaluate("""() => {
      const p=window.__galaxyRenderProbe||{};
      const f=p.frameCalls||[];
      return {renderCalls:p.calls||0, renderedFrames:f.length, maxRenderCallsPerFrame:f.length?Math.max(...f):null,
        meanRenderCallsPerRenderedFrame:f.length?+(f.reduce((a,b)=>a+b,0)/f.length).toFixed(3):null,
        renderSupported:!!p.renderSupported, pmremWork:p.pmremWork||0, pmremSupported:!!p.pmremSupported};
    }""")
    uncapped = (profile or {}).get("uncapped") or {}
    frame = raf if raf.get("n") else (uncapped.get("delta") or {})
    return {
        "fps": round(1000 / frame["mean"], 2) if frame.get("mean") else None,
        "frameTimeMs": frame,
        "storeProfileFrameTimeMs": uncapped.get("delta"),
        "frameCpuMs": uncapped.get("frameCpu"),
        "updateCpuMs": uncapped.get("updateCpu"),
        "renderCpuMs": uncapped.get("renderCpu"),
        "gpuTimeMs": uncapped.get("gpu"),
        "profileStart": started,
        "profileStop": profile,
        "renderingPassProbe": probe,
        "scene": (profile or {}).get("scene"),
        "activeQuality": await page.evaluate("STORE3D.quality()"),
        "runtimeQuality": await page.evaluate("STORE3D.perf()"),
        "textureEstimate": state,
        "shaderErrors": await page.evaluate("window.__galaxyShaderDiagnostics ? window.__galaxyShaderDiagnostics.errors.slice() : []"),
        "shaderLogs": await page.evaluate("window.__galaxyShaderDiagnostics ? window.__galaxyShaderDiagnostics.logs.slice() : []"),
    }


async def capture_view(page: Any, run_dir: Path, platform: str, quality: str, sky: str, view: dict[str, Any], seconds: float) -> dict[str, Any]:
    pose = view["pose"]
    await page.evaluate("""(p) => {
      STORE3D.teleport(p.x, p.y, p.yaw, p.pitch);
      const m=STORE3D.motion;
      m.fly=false; m.flightZ=0; m.flightVy=0;
      if (p.flightAltitude) { m.fly=true; m.flightZ=p.flightAltitude; m.flightVy=0; }
      if (p.top && !STORE3D.ui.top) STORE3D.toggleTop();
      if (!p.top && STORE3D.ui.top) STORE3D.toggleTop();
    }""", pose)
    await page.wait_for_timeout(450)
    metrics = await measure_frame(page, seconds)
    safe_view = view["id"].replace("_", "-")
    filename = f"{platform}-{sky}-{quality}-{safe_view}.png"
    image_path = run_dir / "captures" / filename
    await page.screenshot(path=str(image_path), type="png", animations="disabled", timeout=60000)
    return {
        "id": f"{platform}|{sky}|{quality}|{view['id']}",
        "platform": platform,
        "quality": quality,
        "sky": sky,
        "view": view["id"],
        "description": view["description"],
        "pose": pose,
        "image": str(image_path.relative_to(run_dir)),
        "measurements": metrics,
    }


async def open_settings_ui(page: Any) -> None:
    if not await page.locator("#setPanel").is_hidden():
        return
    mobile = await page.evaluate("!!STORE3D.ui.mobile")
    await page.locator(".lcdDockMenu").click()
    await page.locator("#lcdPanel").get_by_role("button", name="Settings", exact=True).click()
    if mobile:
        await page.locator("#lcdPanel").get_by_role("button", name="Settings", exact=True).click()
        await page.wait_for_function("document.querySelector('#setPanel')?.style.display === 'block'", timeout=10000)
    else:
        if not await page.locator("#oSet").is_visible():
            await page.evaluate("document.querySelector('#oToggle').click()")
            await page.locator("#oSet").wait_for(state="visible", timeout=10000)
        await page.locator("#oSet").click()
        await page.wait_for_function("document.querySelector('#setPanel')?.style.display === 'block'", timeout=10000)


async def set_quality_ui(page: Any, quality: str) -> dict[str, Any]:
    await open_settings_ui(page)
    await page.locator(f'#setPanel button[data-k="quality"][data-v="{quality}"]').click()
    await page.wait_for_timeout(200)
    result = await page.evaluate("STORE3D.quality()")
    if await page.locator("#setClose").count() > 0:
        await page.locator("#setClose").click()
    return result


def test_result(name: str, passed: bool | None, details: Any, status: str | None = None) -> dict[str, Any]:
    label = status or ("pass" if passed else "fail" if passed is False else "skip")
    return {"name": name, "status": label, "passed": passed, "details": details}


async def run_desktop_regressions(browser: Any, url: str, directory: Path) -> tuple[list[dict[str, Any]], dict[str, Any]]:
    context, page, diagnostics = await open_sim(browser, url, quality="high", sky="clouds")
    results: list[dict[str, Any]] = []
    await install_probe(page)

    sky_clouds = await wait_for_sky(page, "clouds")
    sky_galaxy = await wait_for_sky(page, "galaxy")
    sky_restored = await wait_for_sky(page, "clouds")
    switch_ok = "galaxy" in (sky_galaxy.get("source") or "") and "galaxy" not in (sky_restored.get("source") or "")
    results.append(test_result("Galaxy and Normal sky switching", switch_ok, {"normalBefore": sky_clouds, "galaxy": sky_galaxy, "normalRestored": sky_restored}))
    results.append(test_result("Normal Mode restoration", switch_ok, sky_restored))

    quality_results = {}
    for quality in ("high", "advanced", "medium", "low"):
        actual = await set_quality_ui(page, quality)
        quality_results[quality] = actual
        expected_low = quality == "low"
        results.append(test_result(
            f"Quality setting: {quality.title()}",
            actual.get("quality") == quality and actual.get("advanced") is (quality == "advanced") and (await page.evaluate("STORE3D.perf()"))["low"] is expected_low,
            actual,
        ))
    await set_quality_ui(page, "high")

    await page.evaluate("STORE3D.teleport(43.25, 29, 0, 0)")
    before_move = await page.evaluate("STORE3D.cam()")
    await page.locator("body").click(position={"x": 100, "y": 100})
    await page.keyboard.down("w")
    await page.wait_for_timeout(600)
    await page.keyboard.up("w")
    await page.evaluate("document.exitPointerLock && document.exitPointerLock()")
    after_move = await page.evaluate("STORE3D.cam()")
    moved = abs(after_move[0] - before_move[0]) + abs(after_move[1] - before_move[1]) > 0.15
    collision = await page.evaluate("STORE3D.blockedAt(-0.2, 30, 0.45, 0)")
    results.append(test_result("Movement and wall collisions", moved and collision, {"before": before_move, "after": after_move, "boundaryBlocked": collision}))

    bay_result = await page.evaluate("""() => {
      const slots=window.BAY_IMAGERY&&BAY_IMAGERY.slots?BAY_IMAGERY.slots():[];
      const slot=slots.find(s=>s.whole&&!s.overstock);
      if (!slot || !window.LCD_SHARED_UI || !LCD_SHARED_UI.openCard) return {available:false, slotCount:slots.length};
      LCD_SHARED_UI.openCard(slot.id);
      return {available:true, slot:slot.id, selected:LCD_SHARED_UI.state.selected, cardCount:document.querySelectorAll('.lcdCard,.lcdSheet,[role="dialog"]').length};
    }""")
    bay_pass = bool(bay_result.get("available") and bay_result.get("selected"))
    results.append(test_result("Bay-photo card interaction", bay_pass, bay_result))
    if bay_pass:
        await page.keyboard.press("Escape")

    hud_result = await page.evaluate("""() => {
      const hud=document.querySelector('#hud'), map=document.querySelector('#mm');
      return {hudPresent:!!hud, hudVisible:!!hud&&getComputedStyle(hud).display!=='none'&&!document.body.classList.contains('hudHidden'),
        minimapPresent:!!map, minimapSize:map?{width:map.width,height:map.height}:null};
    }""")
    results.append(test_result("HUD and minimap", hud_result["hudVisible"] and hud_result["minimapPresent"] and bool(hud_result["minimapSize"]["width"]), hud_result))

    editor_result: dict[str, Any]
    try:
        await page.evaluate("() => window.LCD_EDITOR && LCD_EDITOR.enter()")
        await page.wait_for_function("window.LCD_EDITOR && LCD_EDITOR.on === true", timeout=30000, polling=100)
        editor_result = await page.evaluate("""() => ({on:LCD_EDITOR.on, ready:LCD_EDITOR.ready, saveButton:!!document.querySelector('#edSave'), edits:LCD_EDITOR.undo.length})""")
        await page.evaluate("() => LCD_EDITOR.exit(true)")
        await page.wait_for_function("window.LCD_EDITOR && LCD_EDITOR.on === false", timeout=15000, polling=100)
        editor_result["exitedWithoutSave"] = True
    except Exception as error:
        editor_result = {"error": str(error), "status": getattr(page, "url", "")}
        try:
            await page.evaluate("() => window.LCD_EDITOR && LCD_EDITOR.exit(true)")
        except Exception:
            pass
    results.append(test_result("World editor opens and exits without saving", bool(editor_result.get("on") and editor_result.get("exitedWithoutSave")), editor_result))

    inventory_result = await page.evaluate("""() => {
      const catalog=STORE3D.freightCatalog(),state=STORE3D.freight();
      const product=catalog.find(p=>STORE3D.freightAvailable(p.sku)>0);
      if(!state||!product)return {available:false,catalogCount:catalog.length,hasState:!!state};
      const sku=product.sku,id='galaxy-validation-'+Date.now(),before=STORE3D.freightAvailable(sku);
      const lines=[{sku,qty:1}],applied=STORE3D.freightSales(lines,id),after=STORE3D.freightAvailable(sku);
      const duplicate=STORE3D.freightSales(lines,id),afterDuplicate=STORE3D.freightAvailable(sku);
      return {available:true,catalogCount:catalog.length,sku,before,applied,after,duplicate,afterDuplicate};
    }""")
    inventory_pass = bool(inventory_result.get("available") and inventory_result.get("applied")
                          and inventory_result.get("after") == inventory_result.get("before") - 1
                          and inventory_result.get("duplicate") is True
                          and inventory_result.get("afterDuplicate") == inventory_result.get("after"))
    inventory_result["isolatedBrowserContext"] = True
    results.append(test_result("Inventory ledger and duplicate-sale behavior", inventory_pass, inventory_result))

    if await page.locator("#oToggle").is_visible() and await page.evaluate("document.body.classList.contains('optionsOpen')"):
        await page.locator("#oToggle").click()
    await page.evaluate("STORE3D.enterRegister(1)")
    try:
        await page.wait_for_function("STORE3D.cashier() !== null", timeout=15000, polling=100)
        await page.wait_for_timeout(500)
        checkout_result = await page.evaluate("""() => {
          const frames=[...document.querySelectorAll('iframe')];
          const frame=frames.find(f=>/register/i.test(f.src));
          let title=''; try { title=frame&&frame.contentDocument&&frame.contentDocument.title||''; } catch (_) {}
          return {register:STORE3D.cashier(), iframeLoaded:!!(frame&&frame.contentDocument&&frame.contentDocument.readyState==='complete'), title, frameSrc:frame&&frame.src||null};
        }""")
        await page.evaluate("STORE3D.leaveRegister()")
        checkout_result["restored"] = await page.evaluate("STORE3D.cashier() === null")
    except Exception as error:
        checkout_result = {"error": str(error)}
        await page.evaluate("STORE3D.leaveRegister()")
    results.append(test_result("Checkout register opens and restores play mode", bool(checkout_result.get("register") and checkout_result.get("restored")), checkout_result))

    await page.screenshot(path=str(directory / "regression-desktop-final.png"), type="png", animations="disabled")
    results.append(test_result("Desktop shader diagnostics", not diagnostics["pageErrors"] and not (await page.evaluate("window.__galaxyShaderDiagnostics.errors.length")), {
        "pageErrors": diagnostics["pageErrors"],
        "shaderErrors": await page.evaluate("window.__galaxyShaderDiagnostics.errors.slice()"),
        "shaderLogs": await page.evaluate("window.__galaxyShaderDiagnostics.logs.slice()"),
        "consoleErrors": diagnostics["consoleErrors"],
    }))
    await context.close()
    return results, diagnostics


async def run_failed_sky_test(browser: Any, url: str) -> tuple[dict[str, Any], dict[str, Any]]:
    context, page, diagnostics = await open_sim(browser, url, quality="high", sky="clouds", block_galaxy=True)
    await page.evaluate("STORE3D.setSkyType('galaxy')")
    await page.wait_for_function("STORE3D.ui._skyNotice && STORE3D.ui._skyNotice.toLowerCase().includes('unavailable')", timeout=20000, polling=100)
    await page.wait_for_function("() => {const t=STORE3D._scene().background, i=t&&(t.image||(t.source&&t.source.data)), u=i&&(i.currentSrc||i.src); return !!u&&!String(u).includes('galaxy')}", timeout=15000, polling=100)
    detail = await page.evaluate("""() => {
      const t=STORE3D._scene().background, i=t&&(t.image||(t.source&&t.source.data));
      return {notice:STORE3D.ui._skyNotice, restoredSky:STORE3D.ui._openSkyId, background:i&&(i.currentSrc||i.src)||null};
    }""")
    result = test_result("Failed sky load falls back to Normal sky", bool(detail.get("notice") and detail.get("background") and "galaxy" not in detail["background"]), detail)
    result["intentionalRequestFailures"] = [r for r in diagnostics["requestFailures"] if "open-air-sky-galaxy.jpg" in r["url"]]
    await context.close()
    return result, diagnostics


async def capture_mobile(browser: Any, url: str, seconds: float) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    context, page, diagnostics = await open_sim(browser, url, quality="high", sky="clouds", mobile=True)
    cdp = await context.new_cdp_session(page)
    try:
        await cdp.send("Emulation.setCPUThrottlingRate", {"rate": 4})
    except Exception:
        pass
    await install_probe(page)
    results: list[dict[str, Any]] = []
    for quality in QUALITY_STATES:
        if quality != "high":
            actual = await set_quality_ui(page, quality)
        else:
            actual = await page.evaluate("STORE3D.quality()")
        for sky in SKY_STATES:
            await wait_for_sky(page, sky)
            await page.evaluate("""() => STORE3D.teleport(43.25, 29, 0, 0)""")
            await page.wait_for_timeout(350)
            measured = await measure_frame(page, seconds)
            results.append({
                "id": f"mobile|{sky}|{quality}|main_sales_floor_aisles",
                "platform": "mobile",
                "quality": quality,
                "sky": sky,
                "view": "main_sales_floor_aisles",
                "description": "Mobile perf sample at the matched main sales-floor pose; iPhone 13 landscape emulation with 4x CPU throttle.",
                "pose": {"x": 43.25, "y": 29, "yaw": 0, "pitch": 0, "top": False},
                "activeQuality": actual,
                "measurements": measured,
            })
    await set_quality_ui(page, "advanced")
    await open_settings_ui(page)
    await page.locator('#setPanel button[data-k="battery"][data-v="true"]').click()
    battery_state = await page.evaluate("""() => ({quality:STORE3D.quality(), perf:STORE3D.perf(), mobile:STORE3D.ui.mobile,
      environment:!!STORE3D._scene().environment, pixelRatio:STORE3D.quality().pixelRatio})""")
    battery_pass = battery_state["mobile"] and battery_state["perf"]["medium"] and not battery_state["quality"]["advanced"]
    await page.locator("#setClose").click()
    results.append(test_result("Mobile battery-saving path", battery_pass, battery_state))
    await context.close()
    return results, diagnostics


def image_diff(baseline: Path, after: Path) -> dict[str, Any]:
    with Image.open(baseline).convert("RGB") as a, Image.open(after).convert("RGB") as b:
        if a.size != b.size:
            return {"error": "image sizes differ", "baselineSize": a.size, "afterSize": b.size}
        diff = ImageChops.difference(a, b)
        means = ImageStat.Stat(diff).mean
        luma = diff.convert("L")
        histogram = luma.histogram()
        changed = sum(histogram[13:])
        return {
            "width": a.width,
            "height": a.height,
            "meanAbsoluteError": round(sum(means) / 3, 3),
            "channelMae": [round(v, 3) for v in means],
            "changedPixelsOver12": changed,
            "changedPixelPercentOver12": round(100 * changed / (a.width * a.height), 2),
        }


def pct_change(old: float | None, new: float | None) -> float | None:
    if old is None or new is None or old == 0:
        return None
    return round((new / old - 1) * 100, 2)


def compare_with_baseline(records: list[dict[str, Any]], baseline_dir: Path | None, run_dir: Path) -> dict[str, Any]:
    comparison: dict[str, Any] = {"baseline": str(baseline_dir) if baseline_dir else None, "visual": [], "performance": [], "acceptance": {}}
    if not baseline_dir:
        comparison["acceptance"] = {"status": "pending", "reason": "No baseline run directory was found."}
        return comparison
    try:
        old_report = json.loads((baseline_dir / "results.json").read_text())
        old_by_id = {item["id"]: item for item in old_report.get("captures", []) + old_report.get("mobileCaptures", [])}
    except Exception as error:
        comparison["acceptance"] = {"status": "pending", "reason": f"Could not read baseline results: {error}"}
        return comparison

    perf_desktop, perf_mobile, texture_growth, render_passes, pmrem_work = [], [], [], [], []
    normal_degradation = []
    matched_ids: set[str] = set()
    for record in records:
        old = old_by_id.get(record["id"])
        if not old:
            continue
        matched_ids.add(record["id"])
        old_metrics = old.get("measurements", {})
        new_metrics = record.get("measurements", {})
        old_frame = old_metrics.get("frameTimeMs") or {}
        new_frame = new_metrics.get("frameTimeMs") or {}
        delta = pct_change(old_frame.get("p95"), new_frame.get("p95"))
        pair = {"id": record["id"], "baselineP95Ms": old_frame.get("p95"), "afterP95Ms": new_frame.get("p95"), "p95ChangePercent": delta}
        (perf_mobile if record["platform"] == "mobile" else perf_desktop).append(pair)
        if record["sky"] == "clouds":
            normal_degradation.append(pair)
        old_bytes = ((old_metrics.get("textureEstimate") or {}).get("estimatedBytes"))
        new_bytes = ((new_metrics.get("textureEstimate") or {}).get("estimatedBytes"))
        if old_bytes is not None and new_bytes is not None:
            texture_growth.append({"id": record["id"], "baselineBytes": old_bytes, "afterBytes": new_bytes, "growthBytes": new_bytes - old_bytes})
        old_probe = old_metrics.get("renderingPassProbe") or {}
        new_probe = new_metrics.get("renderingPassProbe") or {}
        old_passes = old_probe.get("maxRenderCallsPerFrame")
        after_passes = new_probe.get("maxRenderCallsPerFrame")
        if old_passes is not None and after_passes is not None:
            render_passes.append({"id": record["id"], "baselineMax": old_passes, "afterMax": after_passes,
                                  "baselineProbeSupported": old_probe.get("renderSupported"), "afterProbeSupported": new_probe.get("renderSupported")})
        pmrem = new_probe.get("pmremWork")
        if pmrem is not None:
            pmrem_work.append({"id": record["id"], "pmremWorkDuringSample": pmrem,
                               "pmremProbeSupported": new_probe.get("pmremSupported")})
        if record["platform"] == "desktop" and record.get("image"):
            old_image = baseline_dir / old["image"]
            new_image = run_dir / record["image"]
            if old_image.is_file() and new_image.is_file():
                visual = image_diff(old_image, new_image)
                visual["id"] = record["id"]
                comparison["visual"].append(visual)

    desktop_ok = bool(perf_desktop) and all(x["p95ChangePercent"] is not None and x["p95ChangePercent"] <= 5 for x in perf_desktop)
    mobile_ok = bool(perf_mobile) and all(x["p95ChangePercent"] is not None and x["p95ChangePercent"] <= 10 for x in perf_mobile)
    coverage_ok = matched_ids == set(old_by_id)
    texture_ok = bool(texture_growth) and max(x["growthBytes"] for x in texture_growth) <= 16 * 1024 * 1024
    pass_ok = bool(render_passes) and all(x["baselineProbeSupported"] and x["afterProbeSupported"] and x["afterMax"] <= x["baselineMax"] for x in render_passes)
    pmrem_ok = bool(pmrem_work) and all(x["pmremProbeSupported"] and x["pmremWorkDuringSample"] == 0 for x in pmrem_work)
    normal_ok = bool(normal_degradation) and all(x["p95ChangePercent"] is not None and x["p95ChangePercent"] <= (5 if "mobile|" not in x["id"] else 10) for x in normal_degradation)
    checks = {
        "allBaselineCapturesCompared": {"status": "pass" if coverage_ok else "fail", "matched": len(matched_ids), "expected": len(old_by_id)},
        "desktopFrameTimeRegressionAtMost5Percent": {"status": "pass" if desktop_ok else "fail", "values": perf_desktop},
        "noUnexpectedPerFramePMREMWork": {"status": "pass" if pmrem_ok else "fail", "values": pmrem_work},
        "noAdditionalRenderingPass": {"status": "pass" if pass_ok else "fail", "values": render_passes},
        "desktopTextureGrowthAtMost16MiB": {"status": "pass" if texture_ok else "fail", "limitBytes": 16 * 1024 * 1024, "values": texture_growth},
        "mobileFrameTimeNoMoreThan10PercentSlower": {"status": "pass" if mobile_ok else "fail", "values": perf_mobile},
        "normalModeNoFrameTimeDegradation": {"status": "pass" if normal_ok else "fail", "values": normal_degradation},
        "visualDiffs": {"status": "review", "reason": "Pixel changes are measured for manual visual review; no approved pixel threshold was found."},
    }
    statuses = [x["status"] for x in checks.values() if x["status"] in ("pass", "fail")]
    comparison["performance"] = {"desktop": perf_desktop, "mobile": perf_mobile, "textureGrowth": texture_growth, "renderingPasses": render_passes, "pmrem": pmrem_work}
    comparison["acceptance"] = {"status": "fail" if "fail" in statuses else "pass", "checks": checks}
    return comparison


def render_report(report: dict[str, Any]) -> str:
    captures = report.get("captures", [])
    mobile = report.get("mobileCaptures", [])
    regressions = report.get("regressionTests", [])
    comp = report.get("comparison", {})
    acceptance = comp.get("acceptance", {})
    lines = [
        f"# Galaxy Mode {report['phase'].title()} Validation",
        "",
        f"- Run: `{report['runId']}`",
        f"- UTC: `{report['createdAtUtc']}`",
        f"- Commit base: `{report['source']['head']}` (dirty source snapshot: `{report['source']['dirty']}`)",
        f"- Desktop captures: {len(captures)} (six views × Normal/Galaxy × High/Advanced)",
        f"- Mobile measurements: {len([x for x in mobile if x.get('platform') == 'mobile'])} matched main-aisle samples",
        f"- Regression checks: {sum(x['status'] == 'pass' for x in regressions)} pass, {sum(x['status'] == 'fail' for x in regressions)} fail, {sum(x['status'] == 'skip' for x in regressions)} skipped",
        f"- Performance acceptance: **{acceptance.get('status', 'pending').upper()}**",
        "",
        "## Coordinate provenance",
        "",
        report["poseNotice"],
        "",
        "## Regression checks",
        "",
        "| Check | Status | Details |",
        "|---|---|---|",
    ]
    for item in regressions:
        details = json.dumps(item.get("details"), ensure_ascii=False, separators=(",", ":"))
        if len(details) > 220:
            details = details[:217] + "..."
        lines.append(f"| {item['name']} | {item['status'].upper()} | `{details.replace('|', '/').replace('`', '\\`')}` |")
    lines += [
        "",
        "## Rendering measurements",
        "",
        "CPU is shown as frame callback/render/update p95 milliseconds. GPU timing is a WebGL timer query when supported. Texture memory is an estimate over scene-reachable textures, not driver-reported VRAM.",
        "",
        "| Capture | FPS | Frame p95 ms | CPU frame/render/update p95 ms | GPU p95 ms | Draw calls | Triangles | Textures (renderer/estimated) | Est. MiB | Canvas px | Active quality / DPR | Calls per frame | PMREM work | Shader errors |",
        "|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---:|---:|---:|",
    ]
    for item in captures + mobile:
        metrics = item.get("measurements") or {}
        frame = metrics.get("frameTimeMs") or {}
        frame_cpu = metrics.get("frameCpuMs") or {}
        render_cpu = metrics.get("renderCpuMs") or {}
        update_cpu = metrics.get("updateCpuMs") or {}
        gpu = metrics.get("gpuTimeMs") or {}
        scene = metrics.get("scene") or {}
        textures = metrics.get("textureEstimate") or {}
        resolution = textures.get("resolution") or {}
        quality = metrics.get("activeQuality") or {}
        probe = metrics.get("renderingPassProbe") or {}
        shader_errors = metrics.get("shaderErrors")

        def value(obj: dict[str, Any], key: str, digits: int = 2) -> str:
            raw = obj.get(key)
            if raw is None:
                return "n/a"
            return str(round(raw, digits)) if isinstance(raw, (int, float)) else str(raw)

        canvas = f"{resolution.get('width', '?')}×{resolution.get('height', '?')}"
        quality_label = quality.get("quality", "n/a")
        if quality.get("advanced") and quality_label != "advanced":
            quality_label += " (Advanced)"
        quality_label += f" / {value(quality, 'pixelRatio')}×"
        texture_counts = f"{value(scene, 'textures', 0)}/{value(textures, 'estimatedTextureCount', 0)}"
        cpu_p95 = f"{value(frame_cpu, 'p95')}/{value(render_cpu, 'p95')}/{value(update_cpu, 'p95')}"
        shader_count = "n/a" if shader_errors is None else str(len(shader_errors))
        lines.append(
            f"| `{item['id']}` | {value(metrics, 'fps')} | {value(frame, 'p95')} | {cpu_p95} | {value(gpu, 'p95')} "
            f"| {value(scene, 'drawCalls', 0)} | {value(scene, 'triangles', 0)} | {texture_counts} "
            f"| {value(textures, 'estimatedMiB')} | {canvas} | {quality_label} "
            f"| {value(probe, 'maxRenderCallsPerFrame', 0)} | {value(probe, 'pmremWork', 0)} | {shader_count} |"
        )
    if acceptance.get("checks"):
        lines += ["", "## Integration thresholds", "", "| Threshold | Status |", "|---|---|"]
        for name, value in acceptance["checks"].items():
            lines.append(f"| {name} | {value['status'].upper()} |")
        lines += ["", f"Visual comparisons: {len(comp.get('visual', []))} matched desktop pairs measured; inspect the PNG pairs and `results.json` before accepting changes."]
    else:
        lines += ["", "## Integration thresholds", "", "Pending: run an `--phase after` capture against this baseline after Agents 1–4 are integrated."]
    lines += [
        "",
        "## Reproducibility",
        "",
        "Run from the project root:",
        "",
        "```sh",
        "python3 tests/galaxy_validation.py --phase baseline",
        "python3 tests/galaxy_validation.py --phase after --baseline work/galaxy-baseline/<baseline-run>",
        "```",
        "",
        "The preview server blocks POST/PUT/DELETE and replaces `refresh_world()` with a no-op. It does not run `build.py` or `tools/world_compile.js`.",
    ]
    return "\n".join(lines) + "\n"


def add_quality_consistency_checks(captures: list[dict[str, Any]], run_dir: Path) -> list[dict[str, Any]]:
    results = []
    for capture in captures:
        metrics = capture.get("measurements") or {}
        profile = metrics.get("profileStart") or {}
        timing = metrics.get("frameTimeMs") or {}
        probe = metrics.get("renderingPassProbe") or {}
        scene = metrics.get("scene") or {}
        resolution = ((metrics.get("textureEstimate") or {}).get("resolution") or {})
        passed = bool(
            profile.get("started")
            and timing.get("n", 0) > 0
            and metrics.get("fps")
            and probe.get("renderSupported")
            and probe.get("pmremSupported")
            and scene.get("drawCalls") is not None
            and resolution.get("width")
            and not metrics.get("shaderErrors")
        )
        results.append(test_result(
            f"Capture instrumentation: {capture['id']}", passed,
            {"profileStarted": profile.get("started"), "frameSamples": timing.get("n"), "fps": metrics.get("fps"),
             "renderProbeSupported": probe.get("renderSupported"), "pmremProbeSupported": probe.get("pmremSupported"),
             "scene": scene, "resolution": resolution, "shaderErrors": metrics.get("shaderErrors")},
        ))
    for quality in QUALITY_STATES:
        for view in {item["view"] for item in captures if item["quality"] == quality}:
            pair = {item["sky"]: item for item in captures if item["quality"] == quality and item["view"] == view}
            normal = pair.get("clouds")
            galaxy = pair.get("galaxy")
            if not normal or not galaxy:
                results.append(test_result(f"{quality.title()} Normal/Galaxy consistency: {view}", None, {"availableSkies": sorted(pair)}))
                continue
            nm, gm = normal["measurements"], galaxy["measurements"]
            correct_quality = (nm.get("activeQuality") or {}).get("quality") == quality and (gm.get("activeQuality") or {}).get("quality") == quality
            normal_source = (normal.get("skyState") or {}).get("source") or ""
            galaxy_source = (galaxy.get("skyState") or {}).get("source") or ""
            correct_skies = "galaxy" not in normal_source.lower() and "galaxy" in galaxy_source.lower()
            results.append(test_result(
                f"{quality.title()} Normal/Galaxy quality and sky consistency: {view}",
                correct_quality and correct_skies,
                {"normalQuality": nm.get("activeQuality"), "galaxyQuality": gm.get("activeQuality"),
                 "normalSky": normal.get("skyState"), "galaxySky": galaxy.get("skyState"), "expectedSkyLoaded": correct_skies},
            ))
    vertical = next((x for x in captures if x["platform"] == "desktop" and x["quality"] == "high" and x["view"] == "vertical_galaxy" and x["sky"] == "clouds"), None)
    galaxy = next((x for x in captures if x["platform"] == "desktop" and x["quality"] == "high" and x["view"] == "vertical_galaxy" and x["sky"] == "galaxy"), None)
    if vertical and galaxy:
        diff = image_diff(run_dir / vertical["image"], run_dir / galaxy["image"])
        visible = diff.get("changedPixelPercentOver12", 0) >= 1
        results.append(test_result("Near-vertical sky differs between Normal and Galaxy", visible, diff))
    return results


async def execute(args: argparse.Namespace) -> int:
    output_root = Path(args.output_root)
    if not output_root.is_absolute():
        output_root = ROOT / output_root
    run_dir = create_run_dir(output_root, args.phase)
    baseline_dir: Path | None = None
    if args.phase == "after":
        if args.baseline:
            baseline_dir = Path(args.baseline)
            if not baseline_dir.is_absolute():
                baseline_dir = ROOT / baseline_dir
        else:
            choices = sorted((p for p in output_root.glob("baseline-*") if (p / "results.json").is_file()), key=lambda p: p.stat().st_mtime)
            baseline_dir = choices[-1] if choices else None

    if args.phase == "after" and baseline_dir and not (baseline_dir / "results.json").is_file():
        raise SystemExit(f"Baseline run has no results.json: {baseline_dir}")
    chrome = Path(args.chrome or os.environ.get("GALAXY_CHROME", str(CHROME_DEFAULT)))
    if not chrome.is_file():
        raise SystemExit(f"Chrome executable not found: {chrome}. Pass --chrome or set GALAXY_CHROME.")

    pose_notice = (
        "The approved Galaxy Mode Master Plan was not available in the project, local Codex files, or connected Drive during this run. "
        "These provisional reproducible poses follow the existing `STORE3D.teleport(x, y, yaw, pitch)` convention and are sourced from "
        "`tests/smoke_layout.py` and `tests/audit_merch.py`; the vertical-sky and floor/reflection poses are derived from those documented camera positions. "
        "Replace `tests/galaxy_validation/poses.json` with approved plan coordinates when the plan is supplied."
    )
    manifest = {
        "runId": run_dir.name,
        "phase": args.phase,
        "createdAtUtc": datetime.now(timezone.utc).isoformat(),
        "source": {"head": git_value("rev-parse", "--short", "HEAD"), "dirty": bool(git_value("status", "--porcelain")), "status": git_value("status", "--short")},
        "browser": {"executable": str(chrome), "viewport": {"width": 1280, "height": 800}, "mobileEmulation": "844x390, DPR 2, Chromium CPU throttle 4x"},
        "worldRefresh": {"compilerExecuted": False, "buildPyExecuted": False, "refreshHookCalls": 0, "mutatingHttpMethodsBlocked": True},
        "poseNotice": pose_notice,
        "captureFilter": {"views": args.only_view or "all", "qualityStates": args.quality_state or list(QUALITY_STATES), "skyStates": args.sky_state or list(SKY_STATES)},
    }
    (run_dir / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")

    captures: list[dict[str, Any]] = []
    mobile_captures: list[dict[str, Any]] = []
    regression_tests: list[dict[str, Any]] = []
    with ReadOnlyPreview() as preview:
        manifest["previewUrl"] = preview.url
        async with async_playwright() as p:
            browser = await p.chromium.launch(
                executable_path=str(chrome),
                headless=True,
                args=["--enable-gpu", "--ignore-gpu-blocklist", "--enable-webgl", "--enable-precise-memory-info"],
            )
            all_poses = load_poses()
            pose_ids = {p["id"] for p in all_poses}
            unknown_views = set(args.only_view or []) - pose_ids
            if unknown_views:
                raise SystemExit("Unknown view id(s): " + ", ".join(sorted(unknown_views)))
            poses = [p for p in all_poses if not args.only_view or p["id"] in set(args.only_view)]
            selected_quality = args.quality_state or list(QUALITY_STATES)
            selected_skies = args.sky_state or list(SKY_STATES)
            for quality in selected_quality:
                context, page, diagnostics = await open_sim(browser, preview.url, quality=quality, sky="clouds")
                await install_probe(page)
                for sky in selected_skies:
                    sky_state = await wait_for_sky(page, sky)
                    for view in poses:
                        item = await capture_view(page, run_dir, "desktop", quality, sky, view, args.sample_seconds)
                        item["skyState"] = sky_state
                        item["diagnostics"] = diagnostics
                        captures.append(item)
                if "clouds" in selected_skies and "galaxy" in selected_skies and not args.skip_regressions:
                    regression_tests.append(await sky_geometry_consistency(page, quality))
                if quality == "high" and not args.skip_regressions:
                    desktop_results, _ = await run_desktop_regressions(browser, preview.url, run_dir)
                    regression_tests.extend(desktop_results)
                    failed_sky, _ = await run_failed_sky_test(browser, preview.url)
                    regression_tests.append(failed_sky)
                await context.close()

            regression_tests.extend(add_quality_consistency_checks(captures, run_dir))

            if not args.skip_regressions:
                mobile_results, mobile_diag = await capture_mobile(browser, preview.url, args.mobile_sample_seconds)
                for item in mobile_results:
                    if item.get("platform") == "mobile":
                        mobile_captures.append(item)
                    else:
                        regression_tests.append(item)
                regression_tests.append(test_result("Mobile browser diagnostics", not mobile_diag["pageErrors"], mobile_diag))
            await browser.close()
        manifest["worldRefresh"]["refreshHookCalls"] = preview.refresh_hook_calls
        (run_dir / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")

    records = captures + mobile_captures
    comparison = compare_with_baseline(records, baseline_dir, run_dir) if args.phase == "after" else {
        "baseline": None,
        "visual": [],
        "performance": [],
        "acceptance": {"status": "pending", "reason": "This run establishes the before state; integration thresholds are evaluated by a later --phase after run."},
    }
    report = {
        "runId": run_dir.name,
        "phase": args.phase,
        "createdAtUtc": manifest["createdAtUtc"],
        "source": manifest["source"],
        "captureFilter": manifest["captureFilter"],
        "poseNotice": pose_notice,
        "captures": captures,
        "mobileCaptures": mobile_captures,
        "regressionTests": regression_tests,
        "comparison": comparison,
    }
    (run_dir / "results.json").write_text(json.dumps(report, indent=2) + "\n")
    (run_dir / "report.md").write_text(render_report(report))
    print(json.dumps({
        "run": str(run_dir),
        "desktopCaptures": len(captures),
        "mobileMeasurements": len(mobile_captures),
        "regressionPass": sum(x["status"] == "pass" for x in regression_tests),
        "regressionFail": sum(x["status"] == "fail" for x in regression_tests),
        "acceptance": comparison["acceptance"]["status"],
        "refreshWorldHookCalls": manifest["worldRefresh"]["refreshHookCalls"],
    }, indent=2))
    return 1 if any(x["status"] == "fail" for x in regression_tests) or comparison["acceptance"]["status"] == "fail" else 0


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--phase", choices=("baseline", "after"), default="baseline")
    parser.add_argument("--baseline", help="baseline run directory (defaults to latest baseline-* under output root)")
    parser.add_argument("--output-root", default=str(DEFAULT_OUTPUT.relative_to(ROOT)))
    parser.add_argument("--chrome", help="Chrome executable; defaults to /Applications/Google Chrome.app")
    parser.add_argument("--sample-seconds", type=float, default=SAMPLE_SECONDS)
    parser.add_argument("--mobile-sample-seconds", type=float, default=MOBILE_SAMPLE_SECONDS)
    parser.add_argument("--only-view", action="append", help="capture a named view only; may be repeated")
    parser.add_argument("--quality-state", choices=QUALITY_STATES, action="append", help="capture a quality state only; may be repeated")
    parser.add_argument("--sky-state", choices=SKY_STATES, action="append", help="capture a sky state only; may be repeated")
    parser.add_argument("--skip-regressions", action="store_true", help="capture screenshots/profiles only")
    args = parser.parse_args()
    if args.sample_seconds <= 0 or args.mobile_sample_seconds <= 0:
        parser.error("sample durations must be positive")
    return asyncio.run(execute(args))


if __name__ == "__main__":
    raise SystemExit(main())
