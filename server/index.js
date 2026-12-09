const { createServer } = require('./app');
const port = Number.parseInt(process.env.PORT || '3000', 10);
const { httpServer } = createServer();
httpServer.listen(port, () => console.log(`Betray the Floor listening at http://localhost:${port}`));
