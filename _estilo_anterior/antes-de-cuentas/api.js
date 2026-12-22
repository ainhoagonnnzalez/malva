// api.js
// Una sola instancia de axios con la dirección del backend.
// En local usa el puerto 5005; al desplegar se cambia con VITE_API_URL.
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5005/api",
});

export default api;