// Entrar.jsx
// Iniciar sesión o crear cuenta (el mismo formulario cambia según la pestaña).
// Si venimos del horario, al terminar volvemos allí (?volver=/horario).
import { useState } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router";
import CabeceraPagina from "../components/CabeceraPagina";
import { useSesion } from "../context/sesion";
import "./Cuenta.css";

const VACIO = { nombre: "", email: "", password: "" };

function Entrar() {
  const { usuaria, entrar, crearCuenta } = useSesion();
  const [modo, setModo] = useState("entrar"); // "entrar" o "crear"
  const [datos, setDatos] = useState(VACIO);
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const navigate = useNavigate();
  const [params] = useSearchParams();

  // Solo aceptamos rutas de nuestra web (que empiecen por "/") para volver
  const pedida = params.get("volver") || "";
  const volver = pedida.startsWith("/") && !pedida.startsWith("//") ? pedida : "/mis-reservas";

  // Si ya hay sesión, no tiene sentido ver este formulario
  if (usuaria) return <Navigate to={volver} replace />;

  function cambiar(evento) {
    setDatos({ ...datos, [evento.target.name]: evento.target.value });
  }

  async function enviar(evento) {
    evento.preventDefault();
    setError("");
    setEnviando(true);
    try {
      if (modo === "crear") await crearCuenta(datos.nombre, datos.email, datos.password);
      else await entrar(datos.email, datos.password);
      navigate(volver, { replace: true });
    } catch (err) {
      setError(err.response?.data?.mensaje || "No se ha podido conectar. Inténtalo de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  const creando = modo === "crear";

  return (
    <>
      <CabeceraPagina etiqueta="Tu cuenta" titulo={creando ? <>Crea tu <em>cuenta</em></> : <>Hola de <em>nuevo</em></>}>
        <p>
          Necesitas una cuenta para reservar plaza. No pagas nada en la web: el pago se hace en recepción el día de
          tu clase.
        </p>
      </CabeceraPagina>

      <section className="seccion cuenta">
        <div className="cuenta__caja">
          <div className="cuenta__pestanas" role="tablist">
            <button className={!creando ? "activo" : ""} onClick={() => setModo("entrar")} role="tab" aria-selected={!creando}>
              Entrar
            </button>
            <button className={creando ? "activo" : ""} onClick={() => setModo("crear")} role="tab" aria-selected={creando}>
              Crear cuenta
            </button>
          </div>

          <form className="cuenta__form" onSubmit={enviar}>
            {creando && (
              <label>
                Nombre
                <input name="nombre" value={datos.nombre} onChange={cambiar} maxLength={40} autoComplete="given-name" required />
              </label>
            )}
            <label>
              Email
              <input type="email" name="email" value={datos.email} onChange={cambiar} autoComplete="email" required />
            </label>
            <label>
              Contraseña
              <input
                type="password"
                name="password"
                value={datos.password}
                onChange={cambiar}
                minLength={8}
                autoComplete={creando ? "new-password" : "current-password"}
                required
              />
              {creando && <small>Mínimo 8 caracteres.</small>}
            </label>

            {error && <p className="cuenta__error">{error}</p>}

            <button type="submit" className="boton" disabled={enviando}>
              {enviando ? "Un momento…" : creando ? "Crear cuenta" : "Entrar"}
            </button>
          </form>
        </div>

        <aside className="cuenta__demo">
          <h3>Web de demostración</h3>
          <p>
            Malva es un estudio inventado para un portfolio. Usa un email de prueba y una contraseña que no uses en
            ningún otro sitio.
          </p>
        </aside>
      </section>
    </>
  );
}

export default Entrar;
