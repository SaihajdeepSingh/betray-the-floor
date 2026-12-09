# Betray the Floor

**Trust no tile. Not even your own.** A 2–4 player, server-authoritative browser survival game. Tiles collapse two seconds after being stepped on; every 15 seconds surviving players swap positions. Last survivor scores a point; first to three wins the match.

## Run locally

Requires Node.js 20+ and npm.

```powershell
npm install
npm test
npm start
```

Open `http://localhost:3000`. For development, use `npm run dev`.

## Test multiplayer

1. Open two or more tabs at `http://localhost:3000`.
2. Enter a callsign and choose **Create private room** in the first tab.
3. Copy the six-letter room code into the other tabs, enter distinct callsigns, and choose **Join room**. Room codes use uppercase A–Z only.
4. The host selects a swap cadence, then chooses **Launch round**. Use WASD or arrow keys; stay on non-collapsed tiles.
5. Check that tiles crack then vanish, players fall when leaving the arena or standing on a collapsed tile, survivor score changes, and the host can start again.

## Solo practice

Create a room and press **Start round** without inviting anyone. Solo practice remains active until you fall; it ends as a no-point draw, so it does not affect a multiplayer match score.

## Host round settings

Before a host launches a round, they can choose the position-swap cadence: 5, 10, 15, 20, or 30 seconds. The selection remains in place until launch, the server validates it, and the HUD confirms both the selected cadence and each completed swap. A swap needs at least two surviving players, so solo practice intentionally shows no position change.

Player markers ease smoothly between the authoritative server snapshots. This affects only drawing—the server still determines every position, fall, tile collapse, and swap.

## Mobile play

On a phone or tablet, the game switches to an on-screen D-pad below the arena. Hold a direction to move; releasing it stops movement. Desktop players can continue using WASD or arrow keys. For remote mobile devices, deploy to a Node.js host with WebSocket support, then open that public HTTPS URL on each device—do not use `localhost`, which only refers to the device itself.

On desktop, the arena automatically scales to the available browser height so the header, whole board, and player panel fit in one game view.

## Deploy to Render

This project includes `render.yaml` for a Render Web Service, which supports its persistent Socket.IO server.

1. Push this repository to a GitHub repository.
2. In Render, choose **New → Blueprint** and select that GitHub repository.
3. Confirm the service settings from `render.yaml`, then deploy.
4. Open the generated `https://…onrender.com` URL on two phones or browsers and create/join the same room.

Render's free tier can sleep after inactivity, so the first request may take a little longer. Do not deploy this Socket.IO server to static-only or serverless-only hosting.

### Live test deployment

The game is deployed at **https://betray-the-floor.onrender.com**. Open this link on a phone or any browser to create or join a room. The first request after Render's free service sleeps can take 50 seconds or more.

## Separate devices on the same network

1. Run `ipconfig` in PowerShell and find the host computer's IPv4 address (for example `192.168.1.25`).
2. Permit Node.js through the Windows Firewall when prompted, or allow TCP port 3000 on a trusted private network.
3. From another device on that Wi-Fi/LAN, visit `http://<host-ip>:3000` (for example `http://192.168.1.25:3000`).

For public play, use the live Render deployment above rather than a LAN URL.

## Stack

HTML Canvas, vanilla JavaScript, Node.js, Express, Socket.IO, and in-memory room state. See [Architecture](docs/ARCHITECTURE.md), [testing](docs/TESTING.md), and [handover](docs/HANDOVER.md).

