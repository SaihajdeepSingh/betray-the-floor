const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');
const { RoomManager } = require('./rooms/RoomManager');
const C = require('./config/game');

function createServer() {
  const app = express();
  const httpServer = http.createServer(app);
  const io = new Server(httpServer);
  const rooms = new RoomManager();
  const socketRooms = new Map();
  app.use(express.static(path.join(__dirname, '..', 'client')));
  const emitRoom = (room) => { if (room) io.to(room.code).emit('room:state', room.snapshot()); };
  const leaveCurrent = (socket) => {
    const code = socketRooms.get(socket.id);
    if (!code) return;
    socket.leave(code); socketRooms.delete(socket.id);
    emitRoom(rooms.removePlayer(code, socket.id));
  };
  io.on('connection', (socket) => {
    socket.emit('connection:ready', { socketId: socket.id });
    socket.on('room:create', ({ username } = {}, reply = () => {}) => {
      leaveCurrent(socket); const result = rooms.create(socket.id, username);
      if (result.error) return reply({ error: result.error });
      socket.join(result.room.code); socketRooms.set(socket.id, result.room.code); emitRoom(result.room); reply({ code: result.room.code });
    });
    socket.on('room:join', ({ code, username } = {}, reply = () => {}) => {
      leaveCurrent(socket); const result = rooms.join(code, socket.id, username);
      if (result.error) return reply({ error: result.error });
      socket.join(result.room.code); socketRooms.set(socket.id, result.room.code); emitRoom(result.room); reply({ code: result.room.code });
    });
    const beginRound = (socket, payload, callback) => {
      const reply = typeof callback === 'function' ? callback : typeof payload === 'function' ? payload : () => {};
      const settings = payload && typeof payload === 'object' ? payload : {};
      const room = rooms.rooms.get(socketRooms.get(socket.id));
      const result = room?.startRound(socket.id, settings) || { error: 'Join a room first.' };
      if (result.error) return reply(result);
      emitRoom(room);
      reply({});
    };
    socket.on('round:start', (payload, reply) => beginRound(socket, payload, reply));
    socket.on('round:restart', (payload, reply) => beginRound(socket, payload, reply));
    socket.on('player:input', (input) => rooms.rooms.get(socketRooms.get(socket.id))?.setInput(socket.id, input));
    socket.on('disconnect', () => leaveCurrent(socket));
  });
  const loop = setInterval(() => { const now = Date.now(); for (const room of rooms.rooms.values()) { room.tick(now); emitRoom(room); } }, 1000 / C.TICK_RATE);
  httpServer.on('close', () => clearInterval(loop));
  return { app, httpServer, io, rooms };
}
module.exports = { createServer };

