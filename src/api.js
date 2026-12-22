// api.js
// Una sola instancia de axios con la dirección del backend.
// En local usa el puerto 5005; al desplegar se cambia con VITE_API_URL.
import axios from "axios";

// Nombre con el que guardamos el token en el navegador
export const CLAVE_TOKEN = "malva-token";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5005/api",
});

// Antes de cada petición: si hay sesión, añadimos el token en la cabecera
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(CLAVE_TOKEN);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
