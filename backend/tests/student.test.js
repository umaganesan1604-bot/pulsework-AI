//import "dotenv/config";
// import mongoose from "mongoose";
// import connectDB from "../config/db.js";


import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

beforeAll(async () => {
    await connectTestDB();
});

beforeEach(async () => {
    await clearTestDB();
});

afterAll(async () => {
    await closeTestDB();
});

describe("Pothole API Testing", () => {

    // GET
    test("GET potholes", async () => {
        const response = await request(app)
            .get("/api/pothole");

        expect(response.status).toBe(200);
    });

    // POST
    test("POST Pothole", async () => {
        const newPothole = {
            potholeId: "POT101",
            location: "Rajapalayam",
            severity: "Medium",
            status: "Pending",
            description: "Work is pending",
            detectedDate: "2026-12-02",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        const response = await request(app)
            .post("/api/pothole")
            .send(newPothole);

        expect(response.status).toBe(201);
        expect(response.body.message).toBe(
            "Pothole created successfully"
        );
    });

    // UPDATE
    test("PUT Pothole", async () => {
        const newPothole = {
            potholeId: "POT101",
            location: "Rajapalayam",
            severity: "Medium",
            status: "Pending",
            description: "Work is pending",
            detectedDate: "2026-12-02",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        const response = await request(app)
            .post("/api/pothole")
            .send(newPothole);

        let potholeId = response.body.pothole._id;

        const updatedPothole = {
            potholeId: "POT102",
            location: "Rajapalayam-mainroad",
            severity: "High",
            status: "In Progress",
            description: "Repair work started",
            detectedDate: "2026-12-06",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        const respons = await request(app)
            .put(`/api/pothole/${potholeId}`)
            .send(updatedPothole);
        console.log("PUT ERROR:", respons.body);
        console.log("PUT RESPONSE:", JSON.stringify(respons.body, null, 2));
        expect(respons.status).toBe(200);
    });

    // DELETE
    test("DELETE Pothole", async () => {
        const newPothole = {
            potholeId: "POT101",
            location: "Rajapalayam",
            severity: "Medium",
            status: "Pending",
            description: "Work is pending",
            detectedDate: "2026-12-02",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        const response = await request(app)
            .post("/api/pothole")
            .send(newPothole);

        let potholeId = response.body.pothole._id;

        const respons = await request(app)
            .delete(`/api/pothole/${potholeId}`);
        console.log("DELETE ERROR:", respons.body);
        console.log("DELETE RESPONSE:", JSON.stringify(respons.body, null, 2));
        expect(respons.status).toBe(200);
        expect(respons.body.message).toBe(
            "Pothole deleted successfully"
        );
    });

});



// beforeAll(async () => {
//     await connectDB();
// },15000);

// afterAll(async () => {
//     await mongoose.disconnect();
// });

// describe("Student api Testing", () => {

//     test("GET /api/student should return success", async () => {
//         const response = await request(app).get("/api/student");

//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("Student API is running");
//     });

//     test("GET /api/students should return 401", async () => {
//         const response = await request(app).get("/api/students");

//         expect(response.status).toBe(401);
//     });

// });

// const agent=request.agent(app);
// let studentId;

// const testStudent={
//     name:"test student",
//     email:"test@gmail.com",
//     department:"CSE",
//     age:"22",
//     password:"test123",
//     imageUrl:"imageUrl",
//     imagePublicId:"imagePublicId"
// };

// beforeAll(async () =>{
//     await connectDB();
//     const login = await agent
//     .post("/api/students/login")
//     .set("Content-Type","application/json","chartset=utf-8")
//     .send({
//         email:process.env.TEST_EMAIL,
//         password:process.env.TEST_PASSWORD
//     });
//     console.log("Login Status:",login.status);
//     console.log("Login response:",login.body);

//     expect(login.status).toBe(200);
// },30000);

// afterAll(async () =>{
//     await mongoose.disconnect();
// },10000);

// describe("Student CRUD Testing",()=>{
//     test("POST - Add Student",async () =>{
//         const response=await agent
//         .post("/api/students")
//         .send(testStudent);

//         expect(response.status).toBe(201);
//         expect(response.body.message).toBe("Student created successfully");

//         studentId=response.body.student._id;
//     });
// });