const connectedUsers = new Map();

const initializeSocket = (io) => {

    io.on("connection", (socket) => {

        console.log("User Connected:", socket.id);

        socket.on("join", (userId) => {

            connectedUsers.set(userId, socket.id);

            console.log(`User ${userId} joined`);

        });

        socket.on("privateMessage", (data) => {

            const {
                senderId,
                receiverId,
                message
            } = data;

            const receiverSocket = connectedUsers.get(receiverId);

            if (receiverSocket) {

                io.to(receiverSocket).emit("newMessage", {
                    senderId,
                    receiverId,
                    message
                });

            }

        });

        socket.on("disconnect", () => {

            console.log("User Disconnected:", socket.id);

            for (const [userId, socketId] of connectedUsers.entries()) {

                if (socketId === socket.id) {

                    connectedUsers.delete(userId);

                    break;

                }

            }

        });

    });

};

module.exports = initializeSocket;