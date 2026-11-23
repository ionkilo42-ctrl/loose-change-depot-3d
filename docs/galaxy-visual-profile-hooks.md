# Galaxy visual-profile hooks

`STORE3D.applyVisualProfile()` coordinates the committed sky, fog, desktop environment map, renderer quality, existing lights, and quality-dependent scene details. It reads `STORE3D.ui._openSkyId`, which is set only after a sky resource loads successfully. A pending `SET.skyType` selection does not change the active visual profile.

Galaxy keeps the existing `skyType: 'galaxy'` setting and uses its full-resolution equirectangular panorama for the scene background and the desktop PMREM source. Its fog is `THREE.Fog(0x19172f, 140, 560)`. Other sky choices restore the scene's original fog object.

The Galaxy lighting helper registers itself with the `lighting` hook when `STORE3D` becomes available. It is also exposed as `STORE3D.applyGalaxyLightingProfile(active)` and `window.LCD_APPLY_GALAXY_LIGHTING_PROFILE`. It applies Galaxy's sky, ground, and key-light colors while leaving quality-controlled light intensity with the coordinator, then restores the original colors when another sky commits.

Additional lighting or architecture/contact code can register callbacks after `STORE3D` is available:

```js
var removeLightingHook = STORE3D.registerVisualProfileHook('lighting', function (profile) {
  if (profile.isGalaxy) {
    // Apply Galaxy-specific light settings here.
  }
});

var removeArchitectureHook = STORE3D.registerVisualProfileHook('architecture', function (profile) {
  // Reconcile quality-dependent architectural/contact details here.
});
```

Valid hook names are `lighting` and `architecture`. Each callback receives a fresh profile object with `skyId`, `isGalaxy`, `quality`, `highSurface`, `advanced`, `environmentEnabled`, `mobile`, `battery`, `low`, `medium`, `renderer`, `scene`, `fog`, and `environment`. Hooks run after the core profile is applied, both after a successful sky commit and after a quality change. Call the returned function to unregister a callback. Missing hooks are no-ops, and an exception in one hook is logged without preventing the other hook or the render loop from continuing.

The coordinator keeps the existing single `WebGLRenderer` and animation loop. Desktop Advanced remains the only quality that enables real-time shadows; High keeps `NoToneMapping` at exposure `1.0`, while effective desktop Advanced keeps ACES Filmic at `1.02`.
