import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import potholeRouter from "./route/potholeRouter.js";
const app = express();
// read json data from request body
app.use(express.json());
//add security headers
app.use(helmet());
app.use("api/pothole",potholeRouter);
//simple route
app.get("/api/pothole",(req,res)=>{
    res.json({"message":" Potholes API routes"});
})

// // app.get("/api/test",(req,res,next)=>{
// //     next(new Error("test error"));
// });
app.use(errorHandler);
export default app;