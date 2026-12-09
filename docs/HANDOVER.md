# Handover

## Current status

Basic multiplayer MVP and the requested position-swap mechanic are implemented. Dependencies are installed. The initial automated suite passed (7/7), and the server printed its local URL. A final test re-run is pending after small swap/match fixes.

## Exact next task

Run `npm test`, then `npm start`, and conduct the README two-client manual check in a normal local browser session. Record exact results. Do not claim deployment unless a compatible Node/WebSocket host is configured and verified.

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

See `docs/KNOWN_ISSUES.md`. Sites was considered but cannot host this Node Socket.IO implementation. No Git repository exists yet; initialize and checkpoint only after verification.

