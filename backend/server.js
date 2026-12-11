
// import "dotenv/config";

// import dns from "node:dns";
// dns.setServers(["8.8.8.8", "8.8.4.4"]);

// import app from "./app.js";
// import { createServer } from "node:http";
// import { Server } from "socket.io";
// import connectDB from "./config/db.js";
// import socketAuth from "./middleware/socketAuth.js";

// const PORT = process.env.PORT || 5000;

// const server = createServer(app);

// const io = new Server(server, {
//     cors: {
//         origin:process.env.CLIENT_URL,
//         credentials: true
//     }
// });
// app.set("io", io); 
// // Authenticate Socket.IO connections
// io.use(socketAuth);

// // Socket connection
// io.on("connection", (socket) => {
//     console.log("User Connected:", socket.id);

//     socket.on("disconnect", () => {
//         console.log("User disconnected:", socket.id);
//     });
// });

// async function startServer() {
//     try {
//         await connectDB();

//         server.listen(PORT,"0.0.0.0", () => {
//             console.log(`Server is running on port ${PORT}`);
//         });

//     } catch (error) {
//         console.error("Server startup error:", error);
//         process.exit(1);
//     }
// }

// startServer();


import "dotenv/config";

import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import app from "./app.js";
import { createServer } from "node:http";
import { Server } from "socket.io";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";

const PORT = process.env.PORT || 5000;

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://pulsework-ai-pbc7.vercel.app",
    process.env.CLIENT_URL
].filter(Boolean).flatMap(origin =>
    origin.split(",").map(value => value.trim())
);

const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin: allowedOrigins,
        credentials: true,
        methods: ["GET", "POST"]
    }
});

app.set("io", io);

io.use(socketAuth);

io.on("connection", (socket) => {
    console.log("User Connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

async function startServer() {
    try {
        await connectDB();

        server.listen(PORT, "0.0.0.0", () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup error:", error);
        process.exit(1);
    }
}

startServer();
