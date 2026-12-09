# Handover

## Current status

Basic multiplayer MVP and the requested position-swap mechanic are implemented. Dependencies are installed. `npm test` passed 8/8, including a real Socket.IO connection/room creation test. The server was successfully started and printed `http://localhost:3000`.

## Exact next task

Conduct the README two-client manual check in a normal local browser session. Record exact results. Then select a Node/WebSocket-compatible host and deploy only if its public link can be verified. Do not use Sites for hosting this Socket.IO server.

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

