// context/SesionProvider.jsx
// Guarda quién ha iniciado sesión y ofrece entrar, crear cuenta y salir.
// El token se guarda en localStorage para no perder la sesión al recargar.
import { useEffect, useState } from "react";
import api, { CLAVE_TOKEN } from "../api";
import { SesionContexto } from "./sesion";

function SesionProvider({ children }) {
  const [usuaria, setUsuaria] = useState(null);
  // Si hay un token guardado, empezamos "comprobando" hasta que el servidor lo confirme
  const [comprobando, setComprobando] = useState(() => Boolean(localStorage.getItem(CLAVE_TOKEN)));

  // Al abrir la web: si hay token, preguntamos al servidor quién es
  useEffect(() => {
    if (!localStorage.getItem(CLAVE_TOKEN)) return;
    api
      .get("/auth/yo")
      .then((respuesta) => setUsuaria(respuesta.data))
      .catch(() => localStorage.removeItem(CLAVE_TOKEN)) // token caducado o no válido
      .finally(() => setComprobando(false));
  }, []);

  // El servidor devuelve { token, usuaria } tanto al entrar como al registrarse
  function guardarSesion(datos) {
    localStorage.setItem(CLAVE_TOKEN, datos.token);
    setUsuaria(datos.usuaria);
  }

  async function entrar(email, password) {
    const respuesta = await api.post("/auth/login", { email, password });
    guardarSesion(respuesta.data);
  }

  async function crearCuenta(nombre, email, password) {
    const respuesta = await api.post("/auth/registro", { nombre, email, password });
    guardarSesion(respuesta.data);
  }

  function salir() {
    localStorage.removeItem(CLAVE_TOKEN);
    setUsuaria(null);
  }

  return (
    <SesionContexto.Provider value={{ usuaria, comprobando, entrar, crearCuenta, salir }}>
      {children}
    </SesionContexto.Provider>
  );
}

export default SesionProvider;
