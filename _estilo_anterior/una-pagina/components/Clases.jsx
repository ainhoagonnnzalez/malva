// Clases.jsx
// Las tres disciplinas, cada una con su foto, su nivel en una pestaña y datos concretos.
import "./Clases.css";

const TIPOS = [
  {
    nombre: "Reformer",
    nivel: "Todos los niveles",
    foto: "/images/horizontal2.jpg",
    datos: "50 min · 8 plazas · Máquina",
    texto: "La máquina con muelles que ayuda o resiste según el ejercicio. Es la clase más completa para fuerza y postura.",
  },
  {
    nombre: "Mat",
    nivel: "Inicial",
    foto: "/images/horizontal1.jpg",
    datos: "50 min · 12 plazas · Esterilla",
    texto: "El método original, en esterilla y con tu propio peso. Ideal para empezar o para trabajar la movilidad.",
  },
  {
    nombre: "Barre",
    nivel: "Intermedio",
    foto: "/images/portada.jpg",
    datos: "45 min · 10 plazas · Barra",
    texto: "Pilates con barra de ballet. Series cortas e intensas que trabajan piernas, glúteos y brazos.",
  },
];

function Clases() {
  return (
    <section className="clases" id="clases">
      <div className="clases__cabecera">
        <h2 className="titular">Nuestras clases</h2>
        <p>Tres disciplinas, un mismo método. Si no sabes cuál elegir, empieza por Mat o por un Reformer de iniciación.</p>
      </div>

      <div className="clases__lista">
        {TIPOS.map((tipo) => (
          <article key={tipo.nombre} className="clase">
            <div
              className="clase__foto"
              style={{ backgroundImage: `url(${tipo.foto})` }}
              role="img"
              aria-label={`Clase de ${tipo.nombre}`}
            ></div>
            <span className="clase__nivel">{tipo.nivel}</span>
            <h3>{tipo.nombre}</h3>
            <p className="clase__datos">{tipo.datos}</p>
            <p>{tipo.texto}</p>
            <a href="#horario" className="enlace">
              Ver horario de {tipo.nombre}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Clases;
