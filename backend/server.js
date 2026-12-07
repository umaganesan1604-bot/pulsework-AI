import dns from "node:dns";
dns.setServers(["8.8.8.8","8.8.4.4"]);
import app from "./app.js";
import dotenv from "dotenv";
dotenv.config();
import { createServer } from "node:http";
import {Server} from "socket.io";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";


const PORT = process.env.PORT;
const server=createServer(app);
const io=new Server(server,{
    cors:{
        origin:[
            "http://localhost:5173",
            "http://localhost:5174"
        ],
        credentials:true
    }
});
//check jwt before allowing connection
io.use(socketAuth);

//when frontend connects
io.on("connection",(socket)=>{
    console.log("User Connected:",socket.id);

    //when frontend desconnects
    socket.on("disconnect",()=>{
        console.log("User disconnected");
    });
}); 
async function startServer() {
    await connectDB();

    server.listen(PORT,()=>{
        console.log("Server is running on port"+PORT);
    });
}
startServer();