# Web deployment

The modular static web build is deployed separately from the Lanternline homepage at:

- `https://play.getlanternline.com/`

This keeps the store walkthrough isolated from Lanternline's existing Next.js app and gives the play subdomain room for other experiences:

- `https://play.getlanternline.com/` is the Lanternline Play directory.
- `https://play.loosechangedepot.getlanternline.com/` is the Loose Change Depot simulator (`loose-change-depot-play` Vercel project).

The web build has a small HTML shell, external CSS and JavaScript modules, a separate cashier simulator page, Three.js, and a separate plan-underlay image. The simulator pages and directory include `noindex,nofollow` metadata.

To prepare a new build after changing the simulator source, choose a new empty output folder:

```sh
python3 tools/export_web.py web-release-next
```

Deploy the contents of that generated folder from the `loose-change-depot-play` Vercel project. The preview server at `http://127.0.0.1:4173/` continues to serve the modular source directly for local iteration.

The export needs `~/Downloads/loose-change-depot-v11.html` for the existing Three.js runtime and plan-underlay image, because this source snapshot does not include those original files.
