import dns from "node:dns";
dns.setServers(["8.8.8.8","8.8.4.4"]);
import app from "./app.js";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./config/db.js";

const PORT = process.env.PORT;
async function startServer() {
    await connectDB();

    app.listen(PORT,()=>{
        console.log("Server is running on port"+PORT);
    });
}
startServer();