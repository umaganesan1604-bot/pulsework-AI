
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
  origin: "http://localhost:5173",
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

// Error handling
app.use(errorHandler);

export default app;
