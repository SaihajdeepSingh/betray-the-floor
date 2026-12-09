# Handover

## Current status

Basic multiplayer MVP and the requested position-swap mechanic are implemented. Render deployment configuration is in progress: `render.yaml` is prepared for a persistent Node/Socket.IO Web Service, but no GitHub remote or Render service is configured.

## Exact next task

Push the local Git repository to GitHub, connect it to a Render Blueprint deployment, and record the verified public URL. Then open that HTTPS URL on two mobile devices and complete the two-client test in README.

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

