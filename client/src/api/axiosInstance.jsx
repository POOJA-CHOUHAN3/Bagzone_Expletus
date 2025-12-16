
import axios from "axios";

// ALWAYS send cookies with requests
axios.defaults.withCredentials = true;

const API = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true, // VERY IMPORTANT
  headers: {
    "Content-Type": "application/json",
  },
});

// ❌ REMOVE TOKEN BASED AUTH (since backend uses cookies)
// So delete the interceptor that adds Authorization header

API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response || error.message);
    return Promise.reject(error);
  }
);

export default API;
