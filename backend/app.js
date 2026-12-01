
import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import potholeRouter from "./route/potholeRouter.js";
import cors from "cors";

const app = express();
app.use(cors({
  origin:"http://localhost:5173"
}));



// read json data from request body
app.use(express.json());

// add security headers
app.use(helmet());

// pothole routes
app.use("/api/pothole", potholeRouter);

// simple route
app.get("/api", (req, res) => {
    res.json({ "message": "Potholes API routes" });
});

app.use(errorHandler);

export default app;
