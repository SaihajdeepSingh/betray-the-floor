# Testing

## Automated

| Command | Purpose | Actual result |
|---|---|---|
| `npm test` | Room/rules and Socket.IO smoke tests | PASS: 8 tests passed, 0 failed in 351 ms. Covers rooms, capacity, host/start rule, collapse/elimination, draw/scoring, swaps, match reset, and live Socket.IO room creation. |
| `npm start` | Start production entry point | PASS: printed `Betray the Floor listening at http://localhost:3000`. |
| `npm test` after movement follow-up | Verify held authoritative input | PASS: 9 tests passed, 0 failed in 350 ms; includes `accepted held input changes a living player position`. |
| `npm test` after solo practice update | Verify one-player start and no-point round completion | PASS: 10 tests passed, 0 failed in 326 ms. |
| `npm test` after realtime diagnosis | Verify Socket.IO room start, input, and position snapshot | PASS: 10 tests passed, 0 failed in 354 ms. The live client test confirms `right` produces a later player x-position greater than its spawn position. |
| `npm test` after round-start crash fix | Verify the browser's start event payload and acknowledgement | PASS: 10 tests passed, 0 failed in 359 ms. The Socket.IO test sends `round:start` as `{}` plus an acknowledgement, exactly as the browser does. |
| `npm test` after mobile controls | Regression check after responsive/touch client change | PASS: 10 tests passed, 0 failed in 355 ms. Server syntax checks also passed. |
| `npm test` after viewport-fit layout | Regression check after desktop sizing change | PASS: 10 tests passed, 0 failed in 383 ms. |
| `npm test` after UI/swap-cadence update | Rules, realtime socket flow, and host cadence validation | PASS: 11 tests passed, 0 failed in 358 ms. |
| `npm test` after alphabet-only room codes | Room-code generation, validation, and full regression suite | PASS: 11 tests passed, 0 failed in 403 ms. Codes are generated from uppercase A–Z and malformed joins are rejected. |
| `node --check client/js/main.js`; `node --check client/js/renderer.js`; `npm test` after smooth-motion/swap update | Client syntax plus authoritative cadence, swap, and Socket.IO regression coverage | PASS: both client modules parsed; 11 tests passed, 0 failed in 374 ms. The selected 5-second cadence is preserved through Socket.IO and executes a two-survivor position exchange. |
| `curl.exe https://betray-the-floor.onrender.com/` after a reported disconnect | Public-service reachability | PASS: HTTP 200; the current Render service returned the latest menu HTML. This cannot restore the room that existed before any service restart. |
| Browser/local HTTP preview | Verify served page visually | Not verified: the browser and a separate shell process could not reach the retained local server in this sandbox. |

## Manual procedure

Follow the two-tab test in README. On joining, the green text says `Controls armed`. When any movement key is held it must turn yellow and say `Moving: ...`; if it does not, click the arena and try again. Verify: invalid room error, host-only start, tile collapse at about two seconds, fall elimination, same-tick draw, score increment, restart, forced/normal disconnect, and 15-second swap. Manual verification is pending and must be done from a normal local browser session.

## Lobby behavior

A room with one player is intentionally a lobby: it cannot start a round or move a player. The arena now says exactly how many more players are needed and hides player circles until a round starts. This UI behavior was updated after a user report; the automated suite remains 9 passing tests, while a local two-tab visual confirmation is still pending.

This rule has been superseded by solo practice: a host can now start a one-player round. Manual follow-up: verify the solo lobby says `Solo practice ready`, the round starts, movement works, and falling ends the round without changing score.

## Manual mobile check

1. Open the game on a phone or use a browser device emulator at a narrow viewport.
2. Create a room and start solo practice.
3. Hold each D-pad direction; confirm the active button glows and the player moves in the expected direction.
4. Release each button; confirm movement stops.
5. Join the same room from a second phone/browser once the app is hosted on a public WebSocket-capable URL.

This manual mobile check has not been performed in this environment.

## Manual desktop layout check

At a typical laptop viewport, start a round and confirm the header, full 15×15 arena, and player panel appear without document scrolling. This visual check is pending in this environment.

## Manual launch-panel check

As host, create a room and confirm the launch panel shows the five swap options. Select a non-default cadence and confirm the HUD keeps that selected value before launch. Start a two-player round, keep both players alive until the timer ends, then confirm the HUD says `Positions swapped!`, flashes, and the players exchange locations. This visual/browser check is pending in this environment.

## Public deployment check

PASS: the Render Blueprint created a live Node Web Service at `https://betray-the-floor.onrender.com`. The public URL returned the Betray the Floor menu and successfully created a Socket.IO room (`LUSOZN`) during verification. Two-device mobile gameplay remains a manual test.

