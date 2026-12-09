# Handover

## Current status

Basic multiplayer MVP and the requested position-swap mechanic are implemented. Desktop viewport-fit layout is implemented: the arena sizes from available viewport height so the HUD, board, and player panel fit one game view. `npm test` remains 10/10; a local browser visual confirmation is pending.

## Exact next task

Refresh the local browser and manually confirm the full desktop arena fits without scrolling. Then test a narrow mobile viewport or physical phone with the D-pad, deploy to a Node/WebSocket-capable host, and complete the two-client test in README.

## Key files

- Server authority: `server/game/GameRoom.js`, `server/rooms/RoomManager.js`, `server/app.js`
- Client: `client/index.html`, `client/js/main.js`, `client/js/renderer.js`
- Tests: `tests/game-room.test.js`, `tests/socket-connectivity.test.js`

## Commands

```powershell
npm install
npm test
npm start
```

## Known limitations

See `docs/KNOWN_ISSUES.md`. Sites was considered but cannot host this Node Socket.IO implementation. Git checkpoints: `0a85d4b` (MVP) and `59d2bab` (verification).

