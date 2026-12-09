# Handover

## Current status

Basic multiplayer MVP and the requested position-swap mechanic are implemented. The lobby-clarity follow-up is complete: a solo room visibly says another player must join, and player circles render only during a live round. `npm test` remains 9/9.

## Exact next task

Open a second browser tab (or device), join the room with its code and a different name, then have the host start the round. Manually confirm the movement indicator turns yellow and the player moves after pressing WASD or arrows. Record exact results, then conduct the full two-client check in README.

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

