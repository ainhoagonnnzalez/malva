// Navbar.jsx
// Barra de aviso arriba y, debajo, logo centrado con los enlaces a los lados.
// En móvil los enlaces se esconden en un menú desplegable.
// En la portada la cabecera va transparente encima de la foto, y se vuelve crema al bajar.
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { useSesion } from "../context/sesion";
import "./Navbar.css";

const IZQUIERDA = [
  { ruta: "/clases", texto: "Clases" },
  { ruta: "/horario", texto: "Horario" },
  { ruta: "/precios", texto: "Precios" },
];

const DERECHA = [
  { ruta: "/estudio", texto: "Estudio" },
  { ruta: "/contacto", texto: "Contacto" },
];

function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [haBajado, setHaBajado] = useState(false);
  const { pathname } = useLocation();
  const { usuaria } = useSesion();
  // Con sesión, el enlace lleva a tus reservas; sin sesión, a entrar
  const cuenta = usuaria
    ? { ruta: "/mis-reservas", texto: "Mis reservas" }
    : { ruta: "/entrar", texto: "Entrar" };
  const cerrarMenu = () => setMenuAbierto(false);

  const esInicio = pathname === "/";

  // Escuchamos el scroll para saber si ya hemos bajado de la foto
  useEffect(() => {
    function alHacerScroll() {
      setHaBajado(window.scrollY > 80);
    }
    alHacerScroll();
    window.addEventListener("scroll", alHacerScroll);
    // Al salir del componente quitamos el listener para no acumularlos
    return () => window.removeEventListener("scroll", alHacerScroll);
  }, []);

  // Con el menú abierto, la página de detrás no se mueve
  useEffect(() => {
    document.body.style.overflow = menuAbierto ? "hidden" : "";
  }, [menuAbierto]);

  // Transparente solo en la portada, arriba del todo y con el menú cerrado
  const transparente = esInicio && !haBajado && !menuAbierto;

  let clases = "cabecera";
  if (esInicio) clases += " cabecera--inicio";
  if (transparente) clases += " cabecera--transparente";

  return (
    <header className={clases}>
      <p className="cabecera__aviso">Primera clase de Reformer a 15 € · Carrer de Verdi 32, Gràcia</p>

      <div className="navbar">
        <nav className="navbar__lado">
          {IZQUIERDA.map((enlace) => (
            <NavLink key={enlace.ruta} to={enlace.ruta}>
              {enlace.texto}
            </NavLink>
          ))}
        </nav>

        <Link to="/" className="navbar__logo" onClick={cerrarMenu}>
          Malva
        </Link>

        <nav className="navbar__lado navbar__lado--derecha">
          {DERECHA.map((enlace) => (
            <NavLink key={enlace.ruta} to={enlace.ruta}>
              {enlace.texto}
            </NavLink>
          ))}
          <NavLink to={cuenta.ruta}>{cuenta.texto}</NavLink>
          <Link to="/horario" className={`boton ${transparente ? "boton--claro" : ""}`} onClick={cerrarMenu}>
            Reservar
          </Link>
          <button
            className="navbar__menu"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-expanded={menuAbierto}
          >
            <span className="navbar__rayas" aria-hidden="true"></span>
            {menuAbierto ? "Cerrar" : "Menú"}
          </button>
        </nav>
      </div>

      {/* Menú de móvil: solo se pinta si está abierto */}
      {menuAbierto && (
        <nav className="navbar__movil">
          {[...IZQUIERDA, ...DERECHA, cuenta].map((enlace) => (
            <NavLink key={enlace.ruta} to={enlace.ruta} onClick={cerrarMenu}>
              {enlace.texto}
            </NavLink>
          ))}
          <p className="navbar__movil-datos">
            Carrer de Verdi 32, Gràcia
            <br />
            Lunes a viernes 8:30 – 21:00 · Sábados 9:30 – 13:00
          </p>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
