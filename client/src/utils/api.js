import axios from "axios";
import { storage } from "./storage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

export const api = axios.create({
  baseURL: API_URL,
  timeout: 8000,
});

api.interceptors.request.use((config) => {
  const session = storage.get("user");
  if (session?.token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${session.token}`;
  }
  return config;
});

export const authHeader = () => {
  const session = storage.get("user");
  return session?.token ? { Authorization: `Bearer ${session.token}` } : {};
};

export const getApiBaseUrl = () => API_URL;
