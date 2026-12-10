
import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";

import errorHandler from "./middleware/errorHandler.js";
import potholeRouter from "./route/potholeRouter.js";
import aiRouter from "./route/aiRouter.js";

const app = express();

// Security
app.use(helmet());

// Local frontend connection
app.use(cors({
  origin:process.env.CLIENT_URL,
  credentials: true
}));

// Middleware
app.use(express.json());
app.use(cookieParser());

// API routes
app.use("/api/ai", aiRouter);
app.use("/api/pothole", potholeRouter);

app.get("/api", (req, res) => {
  res.json({ message: "Potholes API routes" });
});

app.get("/health",(req,res)=>{
  res.status(200).json({
    success:true,
    message:"Backend is running"
  });
});

// Error handling
app.use(errorHandler);

export default app;
