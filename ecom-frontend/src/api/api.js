// import axios from "axios";

// const api = axios.create({
//     baseURL: `${import.meta.env.VITE_BACK_END_URL}/api`,
//     withCredentials: true,
// });

// export default api;
// src/api/api.js
import axios from "axios";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_BACK_END_URL}/api`,
  withCredentials: true,
});

// 🔥 Automatically attach JWT for ALL admin/seller requests
api.interceptors.request.use(
  (config) => {
    const stored = localStorage.getItem("auth");
    if (stored) {
      const auth = JSON.parse(stored);
      const token = auth?.jwtToken || auth?.token;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
