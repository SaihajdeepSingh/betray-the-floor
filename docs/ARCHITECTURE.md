# Architecture

## Runtime

`server/index.js` starts Express and Socket.IO on one HTTP port. Express serves `client/`; `GameRoom` holds all authority for each in-memory room; `RoomManager` creates and finds rooms. A single server interval advances every room at 20 Hz and emits the latest snapshot. A room is deleted when its last player leaves.

## Event contract

| Event | Direction | Payload | Notes |
|---|---|---|---|
| `connection:ready` | server → client | `{socketId}` | Connection acknowledgement. |
| `room:create` | client → server | `{username}` + acknowledgement | Creates room and caller becomes host. |
| `room:join` | client → server | `{code, username}` + acknowledgement | Rejects unknown, full, or active room. |
| `room:state` | server → room | snapshot | Authoritative shared state. |
| `round:start`, `round:restart` | client → server | acknowledgement | Host only; needs two players. |
| `player:input` | client → server | `{up,down,left,right}` | Boolean intent only. |

## Snapshot

`{code, hostId, status, gridSize, winsToMatch, roundWinnerId, matchWinnerId, nextSwapAt, players, tiles}`. Players expose id, username, colour, x/y, alive, and score. Tiles expose x/y, `cracking` or `collapsed`, and collapse time. Clients never determine game results.

## Sites compatibility

Sites was inspected at this task's start. Its server runtime is Cloudflare Workers and is not compatible with the existing Node Socket.IO server model, so the local Node architecture is deliberately retained. This is not a Sites deployment.

