import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
    {
        message: {
            type: String,
            required: true
        },
        potholeId: {
            type: String,
            required: true
        },
        action: {
            type: String,
            enum: ["created", "deleted"],
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Activity = mongoose.model("Activity", activitySchema);

export default Activity;