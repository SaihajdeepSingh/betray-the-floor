# Handover

## Current status

Basic multiplayer MVP and the requested position-swap mechanic are implemented. Mobile support is implemented: an on-screen Pointer Events D-pad and mobile-safe responsive styles preserve the server-authoritative input model. `npm test` remains 10/10; physical-device verification is pending.

## Exact next task

Manually test a narrow mobile viewport or physical phone with the D-pad, then deploy to a Node/WebSocket-capable host. Open the resulting HTTPS URL on each device (not `localhost`) and complete the two-client test in README.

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

