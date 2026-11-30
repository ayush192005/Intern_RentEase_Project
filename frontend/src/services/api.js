import axios from "axios";

const api = axios.create({
    baseURL: "https://intern-rentease-project-1.onrender.com",
});

export default api;