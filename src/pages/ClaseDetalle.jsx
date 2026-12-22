// ClaseDetalle.jsx
// Página de una disciplina: /clases/reformer, /clases/mat o /clases/barre.
// Lee el slug de la URL, busca sus datos y enseña sus clases de la semana.
import { Link, useParams } from "react-router";
import TIPOS from "../data/tipos";
import Horario from "../components/Horario";
import Banda from "../components/Banda";
import Aparecer from "../components/Aparecer";
import NoEncontrada from "./NoEncontrada";
import "./ClaseDetalle.css";

function ClaseDetalle() {
  const { slug } = useParams();
  const tipo = TIPOS.find((t) => t.slug === slug);

  // Si alguien escribe /clases/yoga, no existe
  if (!tipo) return <NoEncontrada />;

  const otras = TIPOS.filter((t) => t.slug !== slug);

  return (
    <>
      <section className="detalle">
        <div className="detalle__foto" style={{ backgroundImage: `url(${tipo.foto})` }} role="img" aria-label={`Clase de ${tipo.nombre}`}></div>

        <div className="detalle__texto">
          <p className="etiqueta">
            <Link to="/clases">Clases</Link> / {tipo.nombre}
          </p>
          <h1 className="titular detalle__titular">
            <span className="subrayado">{tipo.nombre}</span>
          </h1>

          <dl className="detalle__datos">
            <div>
              <dt>Nivel</dt>
              <dd>{tipo.nivel}</dd>
            </div>
            <div>
              <dt>Duración</dt>
              <dd>{tipo.duracion}</dd>
            </div>
            <div>
              <dt>Grupo</dt>
              <dd>{tipo.plazas}</dd>
            </div>
            <div>
              <dt>Material</dt>
              <dd>{tipo.material}</dd>
            </div>
          </dl>

          {tipo.descripcion.map((parrafo) => (
            <p key={parrafo}>{parrafo}</p>
          ))}

          <a href="#sesiones" className="boton">
            Ver clases de esta semana
          </a>
        </div>
      </section>

      {/* Lo que trabajas en esta clase, pasando en grande */}
      <Banda frases={tipo.trabajas} oscura />

      <section className="detalle__listas seccion">
        <Aparecer>
          <h2>Para quién es</h2>
          <ul>
            {tipo.paraQuien.map((frase) => (
              <li key={frase}>{frase}</li>
            ))}
          </ul>
        </Aparecer>
        <Aparecer retraso={0.12}>
          <h2>Qué trabajas</h2>
          <ul>
            {tipo.trabajas.map((frase) => (
              <li key={frase}>{frase}</li>
            ))}
          </ul>
        </Aparecer>
      </section>

      <section className="seccion" id="sesiones">
        <div className="seccion__cabecera">
          <h2 className="titular">
            Esta <span className="circulo">semana</span>
          </h2>
          <p>Todas las clases de {tipo.nombre} de lunes a sábado. Reserva directamente desde aquí.</p>
        </div>
        <Horario tipo={tipo.nombre} />
      </section>

      <section className="detalle__otras seccion">
        <p className="etiqueta">También te puede interesar</p>
        <div>
          {otras.map((otra) => (
            <Link key={otra.slug} to={`/clases/${otra.slug}`} className="detalle__otra">
              <span>{otra.nombre}</span>
              <small>{otra.nivel} →</small>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export default ClaseDetalle;
