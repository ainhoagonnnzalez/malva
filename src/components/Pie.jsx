// Pie.jsx
// Datos de contacto, horario de recepción, enlaces y redes.
import { Link } from "react-router";
import "./Pie.css";

function Pie() {
  return (
    <footer className="pie">
      <div className="pie__marca">
        <span className="pie__logo">Malva</span>
        <p>Estudio de pilates en Gràcia desde 2021.</p>
      </div>

      <div>
        <h4>Visítanos</h4>
        <p>
          Carrer de Verdi 32
          <br />
          08012 Barcelona
        </p>
      </div>

      <div>
        <h4>Recepción</h4>
        <p>
          Lunes a viernes, 8:30 a 21:00
          <br />
          Sábados, 9:30 a 13:00
        </p>
      </div>

      <div>
        <h4>Estudio</h4>
        <nav className="pie__enlaces">
          <Link to="/clases">Clases</Link>
          <Link to="/horario">Horario</Link>
          <Link to="/precios">Precios</Link>
          <Link to="/contacto">Contacto</Link>
        </nav>
      </div>

      <p className="pie__legal">
        © 2026 Malva Pilates · hola@malvapilates.com · @malva.pilates · Proyecto de portfolio, estudio ficticio
      </p>
    </footer>
  );
}

export default Pie;
