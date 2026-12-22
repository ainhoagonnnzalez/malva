// Navbar.jsx
// Logo en el centro y enlaces repartidos a los lados.
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar__lado">
        <a href="#clases">Clases</a>
        <a href="#horario">Horario</a>
      </nav>

      <a href="#" className="navbar__logo">
        Malva
      </a>

      <nav className="navbar__lado navbar__lado--derecha">
        <a href="#precios">Precios</a>
        <a href="#horario" className="navbar__reservar">
          Reservar
        </a>
      </nav>
    </header>
  );
}

export default Navbar;