# Handover

## Current status

Basic multiplayer MVP and the requested position-swap mechanic are implemented and deployed. The UI has a tactical neon refinement, an SVG favicon, and host-selectable 5/10/15/20/30-second swap cadence. The Render Web Service is live at `https://betray-the-floor.onrender.com`.

Alphabet-only room-code work is complete: room codes now use exactly six uppercase letters at generation, input, and server validation. `npm test` passes 11/11.

Smooth client-side movement interpolation and swap-cadence feedback are complete. The selector no longer resets while the host is choosing a cadence; the HUD confirms selected cadence, no-swap solo status, and completed swaps. `npm test` passes 11/11.

## Exact next task

After this change deploys, open `https://betray-the-floor.onrender.com` on two mobile devices. Create/join a room using a six-letter code, select a non-default swap cadence as host, and record manual multiplayer results. Confirm the markers move smoothly, the HUD says `Positions swapped!`, and the two players exchange locations. The free Render service may take 50 seconds or more to wake after inactivity.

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

