# Agent Instructions

Read `docs/PROGRESS.md` and `docs/HANDOVER.md` before each task. Preserve working functionality; do not restart or migrate the project without explicit approval.

## Required workflow

1. Mark the task IN PROGRESS in `docs/PROGRESS.md`; update `docs/HANDOVER.md` before significant work.
2. Implement the smallest complete change and validate it.
3. Record actual commands/results in `docs/TESTING.md`; never infer a passing result.
4. Update README, architecture, design, decisions, issues, progress, and handover where relevant.
5. Mark VERIFIED only after the appropriate check succeeds. Make a Git checkpoint if Git exists.

## Architecture constraints

- Keep one Node.js server: Express serves `client/`; Socket.IO owns realtime connections.
- The server is authoritative for rooms, positions, input validation, tile timing, elimination, scores, winners, swaps, and round state. Browser clients may send input only.
- Rooms must remain isolated. Clear loops/timers and remove empty rooms.
- No React, Phaser, database, accounts, paid APIs, or unapproved dependencies.
- Keep client input, networking, UI, and Canvas rendering separated. Validate every socket payload.

