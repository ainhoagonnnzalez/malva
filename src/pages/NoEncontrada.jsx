// NoEncontrada.jsx
// Página para cualquier URL que no existe.
import { Link } from "react-router";

function NoEncontrada() {
  return (
    <section className="seccion" style={{ minHeight: "50vh" }}>
      <p className="etiqueta">Error 404</p>
      <h1 className="titular" style={{ margin: "1rem 0 2rem" }}>
        Esta página <em>no</em> existe
      </h1>
      <Link to="/" className="boton">
        Volver al inicio
      </Link>
    </section>
  );
}

export default NoEncontrada;
