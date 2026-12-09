import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
  const isAdminRoute =
    config.url?.startsWith("/admin") ||
    config.url?.startsWith("/site/admin") ||
    (config.url?.startsWith("/orders") && config.method !== "post" && !config.url.includes("my-orders") && !config.url.includes("track")) ||
    (config.url?.startsWith("/categories") && config.method !== "get") ||
    (config.url?.startsWith("/products") && config.method !== "get" && !config.url.includes("reviews"));

  const adminToken = localStorage.getItem("zl_admin_token");
  const userToken = localStorage.getItem("zl_user_token");
  const token = isAdminRoute ? adminToken || userToken : userToken || adminToken;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
