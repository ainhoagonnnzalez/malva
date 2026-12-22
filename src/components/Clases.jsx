// Clases.jsx
// Los tipos de clase en columnas, con un botón a todo el ancho abajo.
import "./Clases.css";

const TIPOS = [
  {
    nombre: "Reformer",
    texto: "En máquina, con muelles que ayudan o resisten. Fuerza, control y postura en grupos de 8.",
  },
  {
    nombre: "Mat",
    texto: "En esterilla y con tu propio peso. La base del método: centro fuerte y columna móvil.",
  },
  {
    nombre: "Barre",
    texto: "Pilates con barra de ballet. Series cortas e intensas para piernas, glúteos y brazos.",
  },
];

function Clases() {
  return (
    <section className="clases" id="clases">
      {TIPOS.map((tipo) => (
        <article key={tipo.nombre} className="clases__columna">
          <div className="clases__contenido">
            <h3>{tipo.nombre}</h3>
            <p>{tipo.texto}</p>
          </div>
          <a href="#horario" className="clases__boton">
            Ver horario
          </a>
        </article>
      ))}
    </section>
  );
}

export default Clases;