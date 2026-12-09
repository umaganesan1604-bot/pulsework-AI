
import Pothole from "../model/Pothole.js";
import User from "../model/User.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";
import Activity from "../model/Activity.js";
// Get all potholes
export const getPotholes = async (req, res) => {
    try {
        const pothole = await Pothole.find();
        logger.info("All Users Fetched");
        res.status(200).json(pothole);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Add Detection



export const addPothole = async (req, res) => {
    try {
        let imageUrl = "";
        let imagePublicId = "";

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const pothole = await Pothole.create({
            potholeId: req.body.potholeId,
            location: req.body.location,
            severity: req.body.severity,
            status: req.body.status,
            description: req.body.description,
            detectedDate: req.body.detectedDate,
            imageUrl: imageUrl,
            imagePublicId: imagePublicId
        });

        // Save Activity History in MongoDB
        await Activity.create({
            message: `New pothole report ${pothole.potholeId} added`,
            potholeId: pothole.potholeId,
            action: "created"
        });

        // Audit log using Winston
        logger.info("Pothole Added", {
            userId: req.user?.id || "Test User",
            potholeId: pothole.potholeId
        });

        // Socket.IO Live Activity and Notification
        const io = req.app.get("io");

        console.log("Socket.IO available:", !!io);
        console.log("Connected clients:", io?.engine.clientsCount);

        const activityData = {
            message: `New pothole report ${pothole.potholeId} added`,
            potholeId: pothole.potholeId,
            action: "created"
        };

        if (io) {
            io.emit("pothole:activity", activityData);

            io.emit("notification:new", {
                message: `New pothole detected at ${pothole.location}`
            });

            console.log("Live activity emitted successfully");
        }

        return res.status(201).json({
            message: "Pothole created successfully",
            pothole
        });

    } catch (err) {
        console.log("ADD POTHOLE ERROR:", err.message);

        return res.status(500).json({
            message: err.message
        });
    }
};

// Get one report
export const getPothole = async (req, res) => {
    try {
        const pothole = await Pothole.findById(req.params.id);

        if (!pothole) {
            return res.status(404).json({
                message: "Pothole not found"
            });
        }
        

        res.status(200).json(pothole);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update report
export const updatePothole = async (req, res) => {
    try {
        const pothole = await Pothole.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!pothole) {
            return res.status(404).json({
                message: "Pothole not found"
            });
        }
 //Audit log
    logger.info("User Updated", {
    userId: req.user?.id || "Test User"
});
        res.status(200).json(pothole);

    } catch (err) {
    console.log("UPDATE ERROR:", err.message);
    res.status(400).json({ message: err.message });
}
};

// Delete report

export const deletePothole = async (req, res) => {
    try {
        const pothole = await Pothole.findByIdAndDelete(req.params.id);

        if (!pothole) {
            return res.status(404).json({
                message: "Pothole not found"
            });
        }

        // Save Activity History in MongoDB
        await Activity.create({
            message: `Pothole report ${pothole.potholeId} deleted`,
            potholeId: pothole.potholeId,
            action: "deleted"
        });

        // Audit log using Winston
        logger.info("Pothole Deleted", {
            userId: req.user?.id || "Test User",
            potholeId: pothole.potholeId
        });

        // Socket.IO Live Activity and Notification
        const io = req.app.get("io");

        const activityData = {
            message: `Pothole report ${pothole.potholeId} deleted`,
            potholeId: pothole.potholeId,
            action: "deleted"
        };

        if (io) {
            io.emit("pothole:activity", activityData);

            io.emit("notification:new", {
                message: `Pothole report ${pothole.potholeId} has been deleted`
            });

            console.log("Pothole delete activity emitted successfully");
        }

        return res.status(200).json({
            message: "Pothole deleted successfully"
        });

    } catch (err) {
        console.log("DELETE ERROR:", err.message);

        return res.status(400).json({
            message: err.message
        });
    }
};

export const registerPothole = async (req, res) => {
    try {
        const { potholeId, password } = req.body;

        if (!potholeId || !password) {
            return res.status(400).json({
                message: "Pothole ID and password are required"
            });
        }

        const existingUser = await User.findOne({ potholeId });

        if (existingUser) {
            return res.status(409).json({
                message: "User already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            potholeId,
            password: hashedPassword,
            role: "admin"
        });
         //audit logs
         logger.info("user Registered",{
        userId:user.id
    });

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            user: {
                id: user._id,
                potholeId: user.potholeId,
                role: user.role
            }
        });

    } catch (error) {
        console.log("Register error:", error);
        return res.status(500).json({
            message: error.message
        });
    }
};



export const loginPothole = async (req, res) => {
    try {
        const { potholeId, password } = req.body;

        // 1. Validate input
        if (!potholeId || !password) {
            return res.status(400).json({
                message: "Enter Pothole ID and password"
            });
        }

        // 2. Find registered user
        const user = await User.findOne({ potholeId })
            .select("+password");

        if (!user) {
            return res.status(404).json({
                message: "User not found. Please register first."
            });
        }

        // 3. Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }
         //audit logs
         logger.info("User Logged in",{
        userId:user.id,
       
    });

        // 4. Generate JWT token
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // 5. Store token in HTTP-only cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        });

        // 6. Send response
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            user: {
                id: user._id,
                potholeId: user.potholeId,
                role: user.role
            }
        });

    } catch (error) {
        console.log("Login error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

// LOGOUT USER
export const logoutPothole = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/"
        });

        logger.info("User Logged out");

        return res.status(200).json({
            success: true,
            message: "Logout successful"
        });

    } catch (error) {
        console.log("Logout error:", error);

        return res.status(500).json({
            success: false,
            message: "Logout failed"
        });
    }
};
      //get profile 


export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Dashboard Statistics

export const getPotholeStats = async (req, res) => {
    try {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        const [
            totalUsers,
            totalPotholes,
            detectedToday,
            pending,
            inProgress,
            resolved,
            highSeverity
        ] = await Promise.all([
            User.countDocuments(),
            Pothole.countDocuments(),
            Pothole.countDocuments({
                detectedDate: {
                    $gte: startOfDay,
                    $lte: endOfDay
                }
            }),
            Pothole.countDocuments({ status: "Pending" }),
            Pothole.countDocuments({ status: "In Progress" }),
            Pothole.countDocuments({ status: "Resolved" }),
            Pothole.countDocuments({ severity: "High" })
        ]);

        res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                totalPotholes,
                detectedToday,
                pending,
                inProgress,
                resolved,
                highSeverity
            }
        });

    } catch (error) {
        console.log("Dashboard stats error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getActivities = async (req, res) => {
    try {
        const activities = await Activity.find()
            .sort({ createdAt: -1 })
            .limit(20);

        return res.status(200).json({
            success: true,
            activities
        });

    } catch (err) {
        console.log("GET ACTIVITIES ERROR:", err.message);

        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};
