// Hero.jsx
// Portada a pantalla completa: una foto, un velo suave y el texto centrado encima.
// Debajo, una fila de datos concretos del estudio.
import { Link } from "react-router";
import "./Hero.css";

const DATOS = [
  { numero: "8", texto: "personas como máximo por clase" },
  { numero: "50'", texto: "de clase, sin prisas al empezar" },
  { numero: "3", texto: "disciplinas: Reformer, Mat y Barre" },
];

function Hero() {
  return (
    <>
      <section className="hero" aria-label="Portada">
        <div className="hero__texto">
          <p className="hero__etiqueta">Estudio de pilates en Gràcia, Barcelona</p>

          <h1 className="hero__titular">
            Pilates <em>en</em> calma
          </h1>

          <p className="hero__intro">Reformer, Mat y Barre en grupos de ocho como máximo.</p>

          <Link to="/horario" className="boton boton--claro">
            Reservar clase
          </Link>
        </div>
      </section>

      <ul className="hero__datos">
        {DATOS.map((dato) => (
          <li key={dato.texto}>
            <strong>{dato.numero}</strong>
            <span>{dato.texto}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Hero;
