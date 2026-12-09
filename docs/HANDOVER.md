# Handover

## Current status

Basic multiplayer MVP and the requested position-swap mechanic are implemented. Solo practice is complete: the host can start with one player; the solo round stays active until a fall and awards no score. `npm test` passes 10/10.

## Exact next task

Manually run one solo practice round: start, press WASD/arrows, verify the yellow movement indicator and moving ball, then deliberately fall and confirm score remains 0. Afterwards conduct the full two-client check in README.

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

