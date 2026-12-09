
import express from "express";

import {
    askGemini,
    detectPotholeWithGemini
} from "../controller/aiController.js";

import aiRateLimiter from "../middleware/aiRateLimiter.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.post("/ask", aiRateLimiter, askGemini);

router.post(
    "/detect",
    aiRateLimiter,
    upload.single("image"),
    detectPotholeWithGemini
);

export default router;
