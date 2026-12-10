
import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL}/api/pothole`,
    withCredentials: true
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

// Register pothole user
export const registerPothole = async (pothole) => {
    const response = await api.post("/register", pothole);
    return response.data;
};

// Login pothole user
export const loginPothole = async (pothole) => {
    const response = await api.post("/login", pothole);
    return response.data;
};

// Get user profile
export const getProfile = async () => {
    const response = await api.get("/profile");
    return response.data;
};
// LOGOUT
export const logoutPothole = async () => {
    const response = await api.post("/logout");
    return response.data;
};

export default api;
