// Navbar.jsx
// Barra de aviso arriba y, debajo, logo centrado con los enlaces a los lados.
// En móvil los enlaces se esconden en un menú desplegable.
import { useState } from "react";
import { Link, NavLink } from "react-router";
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
  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <header className="cabecera">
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
          <Link to="/horario" className="boton">
            Reservar
          </Link>
          <button
            className="navbar__menu"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-expanded={menuAbierto}
          >
            {menuAbierto ? "Cerrar" : "Menú"}
          </button>
        </nav>
      </div>

      {/* Menú de móvil: solo se pinta si está abierto */}
      {menuAbierto && (
        <nav className="navbar__movil">
          {[...IZQUIERDA, ...DERECHA].map((enlace) => (
            <NavLink key={enlace.ruta} to={enlace.ruta} onClick={cerrarMenu}>
              {enlace.texto}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Navbar;
