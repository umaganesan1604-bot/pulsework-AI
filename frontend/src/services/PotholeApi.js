import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api/pothole"
});

// Get all potholes
export const getPotholes = async () => {
    const response = await api.get("/");
    return response.data;
};

// Add pothole
export const addPothole = async (potholeData) => {
    const response = await api.post("/", potholeData);
    return response.data;
};

// Update pothole
export const updatePothole = async (id, potholeData) => {
    const response = await api.put(`/${id}`, potholeData);
    return response.data;
};

// Delete pothole
export const deletePothole = async (id) => {
    const response = await api.delete(`/${id}`);
    return response.data;
};
//register pothole
export const registerPothole = async (pothole) => {
    const response = await api.post("/register", pothole);
    return response.data;
};

//login pothole
 export const loginPothole=async (pothole)=>{
    const response=await api.post("/login",pothole,{withCredentials:true});
    return response.data;
};

//get pothole profile
export const getProfile=async ()=>{
    const response=await api.get("/profile",{withCredentials:true});
    return response.data;
};