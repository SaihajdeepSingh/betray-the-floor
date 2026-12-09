# Testing

## Automated

| Command | Purpose | Actual result |
|---|---|---|
| `npm test` | Room/rules and Socket.IO smoke tests | PASS: 8 tests passed, 0 failed in 351 ms. Covers rooms, capacity, host/start rule, collapse/elimination, draw/scoring, swaps, match reset, and live Socket.IO room creation. |
| `npm start` | Start production entry point | PASS: printed `Betray the Floor listening at http://localhost:3000`. |
| Browser/local HTTP preview | Verify served page visually | Not verified: the browser and a separate shell process could not reach the retained local server in this sandbox. |

## Manual procedure

Follow the two-tab test in README. Verify: invalid room error, host-only start, tile collapse at about two seconds, fall elimination, same-tick draw, score increment, restart, forced/normal disconnect, and 15-second swap. Manual verification is pending and must be done from a normal local browser session.

