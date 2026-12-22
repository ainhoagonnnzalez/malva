// PrimeraVez.jsx
// Bloque malva que explica cómo es la primera clase, en tres pasos.
import { Link } from "react-router";
import "./PrimeraVez.css";

const PASOS = [
  {
    titulo: "Reserva una clase de iniciación",
    texto: "En el horario las verás como nivel Inicial. La primera de Reformer cuesta 15 €.",
  },
  {
    titulo: "Llega 10 minutos antes",
    texto: "Te enseñamos el estudio y la máquina, y nos cuentas si tienes alguna lesión.",
  },
  {
    titulo: "Trae calcetines antideslizantes",
    texto: "Si no tienes, aquí los vendemos. Toallas, agua y taquillas están incluidas.",
  },
];

function PrimeraVez() {
  return (
    <section className="primera-vez">
      <div className="primera-vez__titulo">
        <h2 className="titular">
          ¿Es tu <em>primera</em> vez?
        </h2>
        <Link to="/clases/mat" className="enlace">
          Empieza por Mat
        </Link>
        <div className="primera-vez__foto" role="img" aria-label="Alumna arrodillada en el reformer"></div>
      </div>

      <ol className="primera-vez__pasos">
        {PASOS.map((paso, indice) => (
          <li key={paso.titulo}>
            <span className="primera-vez__numero">{indice + 1}</span>
            <div>
              <h3>{paso.titulo}</h3>
              <p>{paso.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default PrimeraVez;
