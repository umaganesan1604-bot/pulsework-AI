
import express from "express";

import {
    getPotholes,
    addPothole,
    getPothole,
    updatePothole,
    deletePothole,
    registerPothole,
    loginPothole,
    logoutPothole,
    getProfile,
    getPotholeStats,
    getActivities
 } from "../controller/potholeController.js";

import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

//REGISTER
router.post(
    "/register",
    registerPothole
);

//LOGIN
router.post("/login", loginPothole);
//LOGOUT
 router.post("/logout", logoutPothole);

//GET PROFILE
router.get(
    "/profile",
    authMiddleware,
    getProfile
);

//UPLOAD IMAGE
router.post("/upload", upload.single("file"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }

        const result = await uploadToCloudinary(req.file.buffer);

        return res.status(200).json({
            message: "File uploaded successfully",
            imageUrl: result.secure_url,
            imagePublicId: result.public_id
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || "Cloudinary upload failed"
        });
    }
});

//DASHBOARD STATISTICS
 router.get("/dashboard/stats", authMiddleware, getPotholeStats);
router.get("/activities", authMiddleware, roleMiddleware("admin", "student"), getActivities);
//ADD POTHOLE

router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("file"),
    validateSchema,
    addPothole
);


//GET ALL POTHOLES
router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin", "student"),
    getPotholes
);

//GET ONE POTHOLE
router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("admin", "student"),
    getPothole
);

//UPDATE POTHOLE
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    validateSchema,
    updatePothole
);

//DELETE POTHOLE
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deletePothole
);
 
// router.post("/",addPothole);
//  router.get("/",getPotholes);
//  router.put("/:id",updatePothole);
//  router.delete("/:id",deletePothole);
//  router.get("/:id",getPothole);

export default router;
