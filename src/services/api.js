// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // lee desde .env
  withCredentials: true, // si usas cookies/JWT, opcional
});

export default api;