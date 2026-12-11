import mongoose from "mongoose";

export const connectTestDB=async ()=>{
    // await mongoose.connect("mongodb://localhost:27017/pdai");
 const mongoURI=process.env.MONGO_URI;

 if(!mongoURI){
    throw new Error("MONGO_URI is missing");
 }
 await mongoose.connect(mongoURI,{
    serverSelectionTimeoutMS:10000
 });

console.log("Test database connected");
};

//clear test datab

export const clearTestDB=async ()=>{
    await mongoose.connection.dropDatabase();
};
 
//disconnect

export const closeTestDB = async () =>{
    await mongoose.disconnect();

    console.log("Test database disconnected");
};

// import "dotenv/config";
// import mongoose from "mongoose";
// import dns from "node:dns";

// Connect to MongoDB Atlas test database

// export const connectTestDB = async () => {
//     if (!process.env.TEST_MONGO_URI) {
//         throw new Error("TEST_MONGO_URI is missing in .env");
//     }

//     // Fix Node.js DNS resolution
//     dns.setServers(["8.8.8.8", "1.1.1.1"]);

//     await mongoose.connect(process.env.TEST_MONGO_URI);

//     console.log("Atlas test database connected");
// };

// // Clear only the test database
// export const clearTestDB = async () => {
//     await mongoose.connection.dropDatabase();
//     console.log("Test database cleared");
// };

// // Disconnect
// export const closeTestDB = async () => {
//     await mongoose.disconnect();
//     console.log("Test database disconnected");
// };
