const { GameRoom } = require('../game/GameRoom');

class RoomManager {
  constructor() { this.rooms = new Map(); }
  generateCode() {
    let code;
    do code = Math.random().toString(36).slice(2, 8).toUpperCase(); while (this.rooms.has(code));
    return code;
  }
  create(socketId, username) {
    const room = new GameRoom(this.generateCode(), socketId);
    const result = room.addPlayer(socketId, username);
    if (result.error) return result;
    this.rooms.set(room.code, room);
    return { room };
  }
  join(code, socketId, username) {
    const room = this.rooms.get(String(code || '').toUpperCase());
    if (!room) return { error: 'Room not found. Check the six-character code.' };
    if (room.status !== 'lobby') return { error: 'A round is already in progress.' };
    const result = room.addPlayer(socketId, username);
    return result.error ? result : { room };
  }
  removePlayer(roomCode, socketId) {
    const room = this.rooms.get(roomCode);
    if (!room) return null;
    room.removePlayer(socketId);
    if (!room.players.size) this.rooms.delete(roomCode);
    return room;
  }
}
module.exports = { RoomManager };

