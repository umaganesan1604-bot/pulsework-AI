
import mongoose from "mongoose";

const potholeSchema = new mongoose.Schema({
    potholeId: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    location: {
        type: String,
        required: true,
        trim: true
    },
    severity: {
        type: String,
        required: true,
        enum: ["Low", "Medium", "High"]
    },
    status: {
        type: String,
        required: true,
        enum: ["Pending", "In Progress", "Resolved"],
        default: "Pending"
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    detectedDate: {
        type: Date,
        default: Date.now
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },
    imageUrl:{
    type:String,
    default:""
 },
 imagePublicId:{
    type:String,
    default:""
 }
});

const Pothole = mongoose.model("Pothole", potholeSchema);

export default Pothole;
