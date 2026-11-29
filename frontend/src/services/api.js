import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "https://rental-website-vvh1.onrender.com",
});

export default api;