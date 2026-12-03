import express from "express";
import {getPotholes,addPothole,getPothole,updatePothole,deletePothole} from "../controller/potholeController.js";
import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import { registerPothole,loginPothole,getProfile } from "../controller/potholeController.js";
import authMiddleware from "../middleware/authMiddleware.js";   
const router=express.Router();

 router.get("/",getPotholes);
 router.post("/",upload.single("file"),validateSchema,addPothole);
 router.post("/register",registerPothole);
 router.post("/login",loginPothole);
 router.get("/profile",authMiddleware,getProfile);
 router.get("/:id",getPothole);
 router.put("/:id",validateSchema,updatePothole);
 router.delete("/:id",deletePothole);
 export default router;
