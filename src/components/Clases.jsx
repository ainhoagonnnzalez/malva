// Clases.jsx
// Las tres disciplinas en columnas, cada una con foto, pestaña de nivel y enlace a su página.
import { Link } from "react-router";
import TIPOS from "../data/tipos";
import Aparecer from "./Aparecer";
import "./Clases.css";

function Clases() {
  return (
    <div className="clases__lista">
      {TIPOS.map((tipo, i) => (
        // retraso: cada tarjeta entra 0,12 s después de la anterior
        <Aparecer como="article" key={tipo.slug} className="clase" retraso={i * 0.12}>
          {/* Marco que recorta y foto dentro: así la foto puede crecer sin salirse */}
          <Link to={`/clases/${tipo.slug}`} className="clase__marco" aria-label={`Ver la clase de ${tipo.nombre}`}>
            <span className="clase__foto" style={{ backgroundImage: `url(${tipo.foto})` }}></span>
          </Link>
          <span className="clase__nivel">{tipo.nivel}</span>
          <h3>{tipo.nombre}</h3>
          <p className="clase__datos">
            {tipo.duracion} · {tipo.plazas} · {tipo.material}
          </p>
          <p>{tipo.resumen}</p>
          <Link to={`/clases/${tipo.slug}`} className="enlace">
            Más sobre {tipo.nombre}
          </Link>
        </Aparecer>
      ))}
    </div>
  );
}

export default Clases;
