# Local development workflow

## Canonical source

Use this checkout as the single source of truth for Loose Change Depot local development:

the project checkout (this repository)

Make simulator and layout changes here, and run the user-facing preview from here on port `4180`. Future tasks and agents should open this checkout instead of creating another independent copy. If temporary isolation is unavoidable, bring reviewed code changes back here before treating them as current. Keep the existing sibling worktrees intact; they each have separate source and save state.

## Start and verify the preview

Start the preview with the canonical launcher:

```sh
cd /path/to/loose-change-depot
./scripts/start-local-preview.sh
```

The launcher selects the installed Node 22 runtime at `~/.nvm/versions/node/v22.22.0/bin/node`, exports it as `LCD_NODE_BINARY`, and starts `python3 dev_server.py --port 4180` from this checkout. Node compiles the local world modules; the user-facing preview is the Python server. It binds to `127.0.0.1` by default, rebuilds the page from the current `src/` modules, and watches file timestamps so source changes reload in the open sim.

Open <http://127.0.0.1:4180/>. Stop the preview with Ctrl-C in the terminal that runs the launcher.

Before starting, check whether port 4180 is occupied:

```sh
lsof -nP -iTCP:4180 -sTCP:LISTEN
```

The launcher requires `lsof` and exits without stopping anything if any process is listening on 4180. If a process is listed, inspect its command and working directory before stopping it:

```sh
ps -p <PID> -o pid=,command=
lsof -a -p <PID> -d cwd
```

The working directory must be the canonical checkout above. If it is another checkout, stop that server from its own terminal and then start this preview. Do not kill an unknown process or start a second checkout on port 4180. After startup, repeat the `lsof` checks and confirm that the process working directory is canonical; then load the page and confirm the local photo mirror reports ready.

## Keep saved layout and photos together

The editor saves world changes to `world/store-23073/world.edits.json` inside the checkout that is serving the page. Each checkout has its own file, so editing or deleting a fixture in another copy does not change this site's saved layout. Save changes only while this canonical checkout serves port 4180, and verify the edit survives a reload.

Bay photos are read from the existing local snapshot at:

`~/Library/Application Support/Loose Change Depot/local-store-mirror`

The Python preview injects the local mirror client and serves its photo routes from this snapshot; no separate Node API server on port 4181 is required. Keep this snapshot in place. Packaged bay-image assets remain in `src/assets/`. Do not copy, upload, or retrieve photos from a remote service for local preview work.

## Future task handoff

Before editing, read this file and confirm the active working directory is the canonical checkout. Tell helpers to work in this same checkout. If a helper returns changes from a separate worktree, inspect and port those changes into this checkout before considering them part of the live local site. Keep the one-port rule: the user-facing site is `4180`, started from this checkout and using its saved world edits plus the local photo snapshot.

This workflow is local-only; it does not deploy, publish, or transfer data remotely. The preview still uses unchanged embedded Three.js and plan-underlay assets from `~/Downloads/loose-change-depot-v11.html`; full builds need those source inputs.
