
import "dotenv/config";
import mongoose from "mongoose";

export const connectTestDB = async () => {
    const mongoURI = process.env.TEST_MONGO_URI;

    if (!mongoURI) {
        throw new Error("TEST_MONGO_URI is missing in .env");
    }

    await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: 15000,
    });

    console.log("Test database connected");
};

export const clearTestDB = async () => {
    await mongoose.connection.dropDatabase();
    console.log("Test database cleared");
};

export const closeTestDB = async () => {
    if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
    }

    console.log("Test database disconnected");
};
