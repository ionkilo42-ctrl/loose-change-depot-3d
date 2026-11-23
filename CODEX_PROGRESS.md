# Simulator implementation checkpoint

## Active scope
Implement the authorized gameplay and rendering improvements in the existing Three.js r128 source. Do not deploy. Preserve the existing local preview server and unrelated sessions/processes.

## Recovery
Pre-edit copies of the six files being examined are in `/tmp/lcd-implementation-backup-20261101-2142/`.

## Current status
- Source inspection found the existing mobile startup, onboarding, scene, room, and audio modules.
- Existing preview server PID 29266 was already running and remains untouched.
- Next: connect mobile/desktop startup behavior and the two requested Easter eggs, then apply a bounded lighting/material improvement and validate.

## Hardware/scope guard
Mac is on battery; do bounded local checks only. No prolonged render/benchmark. Continue only while thermals remain normal. Truck receiving and inventory loop remain future milestones unless a small safe vertical slice fits after the requested startup/Easter-egg/rendering work is verified.
