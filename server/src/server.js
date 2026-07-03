require("dotenv").config();

const http = require("http");
const { Server } = require("socket.io");

const app = require("./app");

require("./config/database");

const initializeSocket = require("./sockets/socket");

const server = http.createServer(app);

const io = new Server(server, {

    cors: {

        origin: "*"

    }

});

initializeSocket(io);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {

    console.log(`🚀 Server running on http://localhost:${PORT}`);

});