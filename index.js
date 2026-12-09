
const express = require("express");
const { createServer } = require("http");
const { Server } = require("socket.io");

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

app.use(express.static("public"));

let online = 0;
let totalVisitors = 0;

io.on("connection", (socket) => {
    online++;
    totalVisitors++;

    console.log(
        `connected: ${socket.id} (online: ${online})`
    );

    // TASK 1: Welcome
    socket.emit("welcome", {
        message: "Welcome!",
        visitorNumber: totalVisitors
    });

    // TASK 2: Shout
    socket.on("shout", (text) => {
        const result = text.toUpperCase();
        socket.emit("shouted", result);
    });

    // TASK 3: Add
    socket.on("add", (data) => {
        const { a, b } = data;

        if (typeof a !== "number" || typeof b !== "number") {
            socket.emit("bad_input", {
                error: "a and b must be numbers"
            });
        } else {
            const sum = a + b;

            socket.emit("result", {
                sum: sum
            });
        }
    });

});

httpServer.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
