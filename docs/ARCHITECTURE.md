# Architecture

## Runtime

`server/index.js` starts Express and Socket.IO on one HTTP port. Express serves `client/`; `GameRoom` holds all authority for each in-memory room; `RoomManager` creates and finds rooms. A single server interval advances every room at 20 Hz and emits the latest snapshot. A room is deleted when its last player leaves.

The browser input module combines keyboard state and touch-D-pad state into one `{ up, down, left, right }` intent payload. Pointer Events handle touch presses/releases. Touch controls do not move a player locally; they use the same `player:input` server contract as desktop keys. The renderer keeps display-only positions that interpolate toward each server snapshot at animation-frame rate. It snaps only on a round start or confirmed swap, so authority never leaves the server.

If a Socket.IO client disconnects, its player is removed from the room. The client clears its stale board and returns to the room menu; this prevents it from showing a frozen snapshot after a server restart or network reconnection. Since room state is in memory, users must create or join a room again after restarting the server.

## Event contract

| Event | Direction | Payload | Notes |
|---|---|---|---|
| `connection:ready` | server → client | `{socketId}` | Connection acknowledgement. |
| `room:create` | client → server | `{username}` + acknowledgement | Creates room and caller becomes host. |
| `room:join` | client → server | `{code, username}` + acknowledgement | Requires a six-letter uppercase code; rejects unknown, full, or active room. |
| `room:state` | server → room | snapshot | Authoritative shared state. |
| `round:start` | client → server | `{ swapIntervalMs: 5000 \| 10000 \| 15000 \| 20000 \| 30000 }` + acknowledgement | Host only; the server validates and saves cadence. |
| `round:restart` | client → server | acknowledgement | Host only; retains the room's selected cadence. |
| `player:input` | client → server | `{up,down,left,right}` | Boolean intent only. |

## Snapshot

`{code, hostId, status, gridSize, winsToMatch, swapIntervalMs, swapCount, roundWinnerId, matchWinnerId, nextSwapAt, players, tiles}`. `swapCount` increments only after an actual multi-survivor exchange, so clients can visibly confirm it. Players expose id, username, colour, x/y, alive, and score. Tiles expose x/y, `cracking` or `collapsed`, and collapse time. Clients never determine game results.

## Sites compatibility

Sites was inspected at this task's start. Its server runtime is Cloudflare Workers and is not compatible with the existing Node Socket.IO server model, so the local Node architecture is deliberately retained. This is not a Sites deployment.

## Deployment

`render.yaml` describes one Render Node Web Service. Render provides a persistent process suitable for Socket.IO and injects the `PORT` environment variable consumed by `server/index.js`. The service uses `npm ci` and `npm start`; no secrets or database configuration are required for this in-memory MVP.

Verified deployment: `https://betray-the-floor.onrender.com` (Render Web Service `srv-dccf49dbedkc73e03350`).

