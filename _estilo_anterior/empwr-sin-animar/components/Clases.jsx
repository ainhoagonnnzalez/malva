// Clases.jsx
// Las tres disciplinas en columnas, cada una con foto, pestaña de nivel y enlace a su página.
import { Link } from "react-router";
import TIPOS from "../data/tipos";
import "./Clases.css";

function Clases() {
  return (
    <div className="clases__lista">
      {TIPOS.map((tipo) => (
        <article key={tipo.slug} className="clase">
          <Link
            to={`/clases/${tipo.slug}`}
            className="clase__foto"
            style={{ backgroundImage: `url(${tipo.foto})` }}
            aria-label={`Ver la clase de ${tipo.nombre}`}
          ></Link>
          <span className="clase__nivel">{tipo.nivel}</span>
          <h3>{tipo.nombre}</h3>
          <p className="clase__datos">
            {tipo.duracion} · {tipo.plazas} · {tipo.material}
          </p>
          <p>{tipo.resumen}</p>
          <Link to={`/clases/${tipo.slug}`} className="enlace">
            Más sobre {tipo.nombre}
          </Link>
        </article>
      ))}
    </div>
  );
}

export default Clases;
