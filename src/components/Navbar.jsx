// Navbar.jsx
// Barra fina de avisos arriba y, debajo, logo centrado con los enlaces a los lados.
import "./Navbar.css";

function Navbar() {
  return (
    <header className="cabecera">
      <p className="cabecera__aviso">Primera clase de Reformer a 15 € · Carrer de Verdi 32, Gràcia</p>

      <div className="navbar">
        <nav className="navbar__lado">
          <a href="#clases">Clases</a>
          <a href="#primera-vez">Primera vez</a>
          <a href="#horario">Horario</a>
        </nav>

        <a href="#" className="navbar__logo">
          Malva
        </a>

        <nav className="navbar__lado navbar__lado--derecha">
          <a href="#contacto">Contacto</a>
          <a href="#horario" className="boton">
            Reservar
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
