export const socket = window.io();
export const send = (event, payload = {}) => new Promise((resolve) => socket.emit(event, payload, resolve));

