# Game Design

## Rules

Two to four players enter a private room. Players use WASD or arrow keys to move continuously in a 15×15 floating arena. A safe tile becomes cracking when stepped on and collapses permanently two seconds later. Leaving the arena, entering a collapsed tile, or being on one as it collapses eliminates the player.

The host may also begin a solo practice round. Practice ends when the player falls, gives no point, and is intended for learning the movement and collapse timing.

## Mobile controls

Mobile players use a persistent four-way on-screen D-pad under the arena. Pressing a direction emits the same directional input intent as WASD/arrow keys; the server applies movement and sends the resulting shared state. The page accounts for mobile safe areas and uses a one-column layout on narrow screens.

The last living player earns one point. If every player is eliminated during the same simulation tick, the round is a draw. First to three points wins the match. The host starts/restarts rounds without recreating the room.

## Betrayal mechanic

Before launching a round, the host selects a 5, 10, 15, 20, or 30-second swap cadence. The selection remains in the control until launch. At that cadence, the server randomly permutes surviving players' positions simultaneously when at least two players are alive. The HUD presents a countdown, explicitly says when a solo run has nobody to swap with, and confirms each completed swap while the Canvas flashes. Positions are only drawn from survivors, so no player is duplicated or lost.

## Presentation

The intended experience is a tactical neon arcade game: a restrained blue-black grid, cyan system cues, violet room identity, yellow timing information, individual player colours, and visible red cracked tiles. Player markers interpolate between authoritative snapshots at display-frame rate, keeping travel fluid while swaps remain deliberate instant teleports. The UI uses compact, consistently framed information blocks so the arena remains the focal point. Readability has priority over effects.

