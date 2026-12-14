import axios from "axios";

const host = typeof window !== "undefined" ? window.location.hostname : "localhost";
const baseURL = import.meta.env.VITE_API_URL || `http://${host}:5000`;

const axiosClient = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosClient;
