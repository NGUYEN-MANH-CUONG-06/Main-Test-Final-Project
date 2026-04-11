import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

api.interceptors.request.use((config) => {
  try {
    const storage = localStorage.getItem("auth-storage");

    if (storage) {
      const parsed = JSON.parse(storage);
      const token = parsed?.state?.token;

      if (token) {
        config.headers = config.headers ?? {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
  } catch (error) {
    console.error("Failed to parse auth-storage", error);
  }

  return config;
});
