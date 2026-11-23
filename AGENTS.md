# Loose Change Depot local checkout

This is the canonical local preview checkout for the store simulator. Keep local source changes here; do not switch the 4180 preview to a sibling worktree or copy over its saved world edits.

- Start the preview with `./scripts/start-local-preview.sh`. It serves `http://127.0.0.1:4180/`, checks the port first, and refuses to start over an existing listener.
- The preview reads bay photos from the existing owner-local snapshot at `~/Library/Application Support/Loose Change Depot/local-store-mirror`. Keep that snapshot and the packaged `src/assets/bay-imagery` files intact; do not fetch or transfer photo data remotely.
- Creative Mode changes for Store 23073 are saved in `world/store-23073/world.edits.json`. Review and preserve existing operations when changing world layout.
- Keep changes local unless the user explicitly requests an external release or transfer. Preserve the current floor and sky/cloud assets unless the user asks to change them.
- Do not kill an unknown process occupying port 4180. Inspect its listener and report the conflict.
