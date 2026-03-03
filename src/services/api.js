import axios from "axios";

const API = axios.create({
  baseURL: "https://instagram-clone-1-d2th.onrender.com", // 🔥 VERY IMPORTANT
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export default API;n