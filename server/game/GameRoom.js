const C = require('../config/game');

const clampName = (value) => String(value || '').trim().replace(/[^a-zA-Z0-9 _-]/g, '').slice(0, 16);
const tileKey = (x, y) => `${x},${y}`;

class GameRoom {
  constructor(code, hostId) {
    this.code = code;
    this.hostId = hostId;
    this.players = new Map();
    this.tiles = new Map();
    this.status = 'lobby';
    this.roundStartedAt = null;
    this.nextSwapAt = null;
    this.lastTickAt = null;
    this.swapIntervalMs = C.SWAP_INTERVAL_MS;
    this.swapCount = 0;
  }

  addPlayer(id, username) {
    if (this.players.size >= C.MAX_PLAYERS) return { error: 'This room is full.' };
    const name = clampName(username);
    if (!name) return { error: 'Enter a username (letters, numbers, spaces, _ or -).' };
    if ([...this.players.values()].some((player) => player.username.toLowerCase() === name.toLowerCase())) return { error: 'That username is already in this room.' };
    this.players.set(id, { id, username: name, color: C.COLORS[this.players.size], x: 0, y: 0, alive: true, score: 0, input: {} });
    return { player: this.players.get(id) };
  }

  removePlayer(id) {
    this.players.delete(id);
    if (this.hostId === id) this.hostId = this.players.keys().next().value || null;
    if (this.status === 'playing') this.finishIfNeeded(Date.now());
  }

  startRound(requesterId, settings = {}) {
    if (requesterId !== this.hostId) return { error: 'Only the room host can start a round.' };
    const requestedSwapInterval = Number(settings.swapIntervalMs);
    if (requestedSwapInterval && !C.SWAP_INTERVAL_OPTIONS_MS.includes(requestedSwapInterval)) return { error: 'Choose one of the available swap intervals.' };
    if (requestedSwapInterval) this.swapIntervalMs = requestedSwapInterval;
    if (this.status === 'matchOver') {
      for (const player of this.players.values()) player.score = 0;
    }
    this.status = 'playing';
    this.tiles.clear();
    this.roundStartedAt = Date.now();
    this.nextSwapAt = this.roundStartedAt + this.swapIntervalMs;
    this.lastTickAt = this.roundStartedAt;
    this.swapCount = 0;
    const spawns = [[1.5, 1.5], [13.5, 13.5], [13.5, 1.5], [1.5, 13.5]];
    [...this.players.values()].forEach((player, index) => {
      [player.x, player.y] = spawns[index];
      player.alive = true;
      player.input = {};
      this.crackTile(Math.floor(player.x), Math.floor(player.y), this.roundStartedAt);
    });
    return {};
  }

  setInput(id, input) {
    const player = this.players.get(id);
    if (!player || this.status !== 'playing' || !player.alive || !input || typeof input !== 'object') return;
    player.input = { up: input.up === true, down: input.down === true, left: input.left === true, right: input.right === true };
  }

  crackTile(x, y, now) {
    const key = tileKey(x, y);
    if (!this.tiles.has(key)) this.tiles.set(key, { x, y, state: 'cracking', collapseAt: now + C.TILE_COLLAPSE_MS });
  }

  eliminate(player) {
    player.alive = false;
    player.input = {};
  }

  tick(now) {
    if (this.status !== 'playing') return;
    const delta = Math.min((now - this.lastTickAt) / 1000, 0.1);
    this.lastTickAt = now;
    for (const tile of this.tiles.values()) {
      if (tile.state === 'cracking' && now >= tile.collapseAt) tile.state = 'collapsed';
    }
    for (const player of this.players.values()) {
      if (!player.alive) continue;
      const input = player.input;
      let dx = (input.right ? 1 : 0) - (input.left ? 1 : 0);
      let dy = (input.down ? 1 : 0) - (input.up ? 1 : 0);
      if (dx || dy) {
        const norm = Math.hypot(dx, dy);
        dx = (dx / norm) * C.PLAYER_SPEED * delta;
        dy = (dy / norm) * C.PLAYER_SPEED * delta;
        player.x += dx;
        player.y += dy;
      }
      if (player.x < 0 || player.y < 0 || player.x >= C.GRID_SIZE || player.y >= C.GRID_SIZE) {
        this.eliminate(player);
        continue;
      }
      const x = Math.floor(player.x);
      const y = Math.floor(player.y);
      const tile = this.tiles.get(tileKey(x, y));
      if (tile?.state === 'collapsed') this.eliminate(player);
      else this.crackTile(x, y, now);
    }
    if (now >= this.nextSwapAt) this.swapSurvivors(now);
    this.finishIfNeeded(now);
  }

  swapSurvivors(now) {
    const survivors = [...this.players.values()].filter((player) => player.alive);
    if (survivors.length > 1) {
      const positions = survivors.map((player) => ({ x: player.x, y: player.y }));
      const offset = 1 + Math.floor(Math.random() * (survivors.length - 1));
      survivors.forEach((player, index) => Object.assign(player, positions[(index + offset) % positions.length]));
      this.swapCount += 1;
    }
    this.nextSwapAt = now + this.swapIntervalMs;
  }

  finishIfNeeded(now) {
    const survivors = [...this.players.values()].filter((player) => player.alive);
    if (this.players.size === 1 && survivors.length === 1) return;
    if (survivors.length > 1) return;
    this.status = 'roundOver';
    this.nextSwapAt = null;
    this.lastTickAt = now;
    if (survivors.length === 1) {
      survivors[0].score += 1;
      this.roundWinnerId = survivors[0].id;
      this.matchWinnerId = survivors[0].score >= C.WINS_TO_MATCH ? survivors[0].id : null;
      if (this.matchWinnerId) this.status = 'matchOver';
    } else {
      this.roundWinnerId = null;
      this.matchWinnerId = null;
    }
  }

  snapshot() {
    return {
      code: this.code, hostId: this.hostId, status: this.status, gridSize: C.GRID_SIZE, winsToMatch: C.WINS_TO_MATCH, swapIntervalMs: this.swapIntervalMs, swapCount: this.swapCount,
      roundWinnerId: this.roundWinnerId || null, matchWinnerId: this.matchWinnerId || null,
      nextSwapAt: this.nextSwapAt, players: [...this.players.values()].map(({ id, username, color, x, y, alive, score }) => ({ id, username, color, x, y, alive, score })),
      tiles: [...this.tiles.values()]
    };
  }
}

module.exports = { GameRoom };

