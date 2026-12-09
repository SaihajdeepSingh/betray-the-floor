const { GameRoom } = require('../game/GameRoom');
const ROOM_CODE_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

class RoomManager {
  constructor() { this.rooms = new Map(); }
  generateCode() {
    let code;
    do code = Array.from({ length: 6 }, () => ROOM_CODE_ALPHABET[Math.floor(Math.random() * ROOM_CODE_ALPHABET.length)]).join(''); while (this.rooms.has(code));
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
    const normalizedCode = String(code || '').toUpperCase();
    if (!/^[A-Z]{6}$/.test(normalizedCode)) return { error: 'Enter the six-letter room code.' };
    const room = this.rooms.get(normalizedCode);
    if (!room) return { error: 'Room not found. Check the six-letter room code.' };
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

