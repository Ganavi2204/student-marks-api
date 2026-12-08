
const express = require("express");
const { createServer } = require("http");
const { Server } = require("socket.io");

const app = express();

const httpServer = createServer(app);
const io = new Server(httpServer);

app.use(express.static("public"));

let count = 0;

io.on("connection", (socket) => {
    count++;

    console.log("Client connected");
    console.log("Online users:", count);

    // Send welcome message
    socket.emit("welcome", {
        message: `Welcome! You are visitor ${count}`
    });

    // Receive shout message
    socket.on("shout", (text) => {
        const result = text.toUpperCase();

        // Send uppercase message back
        socket.emit("shouted", result);
    });
});

httpServer.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
