# Handover

## Current status

Basic multiplayer MVP and the requested position-swap mechanic are implemented and deployed. The Render Web Service is live at `https://betray-the-floor.onrender.com`; its public menu and Socket.IO room creation were verified.

## Exact next task

Open `https://betray-the-floor.onrender.com` on two mobile devices, create/join a room, and record the manual multiplayer results. The free Render service may take 50 seconds or more to wake after inactivity.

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

See `docs/KNOWN_ISSUES.md`. Sites was considered but cannot host this Node Socket.IO implementation. Deployment source: GitHub `SaihajdeepSingh/betray-the-floor`, Render service `srv-dccf49dbedkc73e03350`.

