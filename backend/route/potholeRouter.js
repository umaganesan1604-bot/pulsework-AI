import express from "express";
import {getPotholes,addPothole,getPothole,updatePothole,deletePothole} from "../controller/potholeController.js";
import validateSchema from "../middleware/validateSchema.js";
//import upload from "../middleware/upload.js";
import { registerPothole,loginPothole,getProfile } from "../controller/potholeController.js";
import authMiddleware from "../middleware/authMiddleware.js";   
import roleMiddleware from "../middleware/roleMiddleware.js";
const router=express.Router();

 router.get("/",getPotholes);
//router.post("/",upload.single("file"),validateSchema,addPothole);
 router.post("/register",registerPothole);
 router.post("/login",loginPothole);
 router.get("/profile",authMiddleware,getProfile);
 router.post("/",authMiddleware,roleMiddleware("admin"),addPothole);
 router.get("/",authMiddleware,roleMiddleware("admin","user"),getPotholes);

 router.get("/:id",getPothole);
 router.put("/:id",authMiddleware,roleMiddleware("admin"),updatePothole);
 router.delete("/:id",authMiddleware,roleMiddleware("admin"),deletePothole);
 export default router;
