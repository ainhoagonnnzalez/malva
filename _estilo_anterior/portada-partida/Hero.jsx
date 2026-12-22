// Hero.jsx
// Portada partida: texto sobre ciruela a la izquierda, foto del estudio a la derecha,
// y una fila de datos concretos abajo.
import { Link } from "react-router";
import "./Hero.css";

const DATOS = [
  { numero: "8", texto: "personas como máximo por clase" },
  { numero: "50'", texto: "de clase, sin prisas al empezar" },
  { numero: "3", texto: "disciplinas: Reformer, Mat y Barre" },
];

function Hero() {
  return (
    <section className="hero">
      <div className="hero__texto">
        <p className="etiqueta">Estudio de pilates en Gràcia, Barcelona</p>

        <h1 className="hero__titular">
          Pilates <em>en</em> grupos pequeños
        </h1>

        <p className="hero__intro">
          Clases de Reformer, Mat y Barre con instructoras certificadas. Te corregimos la postura en cada
          ejercicio porque nunca sois más de ocho.
        </p>

        <div className="hero__acciones">
          <Link to="/horario" className="boton boton--claro">
            Ver horario y reservar
          </Link>
          <Link to="/precios" className="enlace">
            Ver precios
          </Link>
        </div>
      </div>

      <div className="hero__foto" role="img" aria-label="Sala de reformer del estudio Malva"></div>

      <ul className="hero__datos">
        {DATOS.map((dato) => (
          <li key={dato.texto}>
            <strong>{dato.numero}</strong>
            <span>{dato.texto}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Hero;
