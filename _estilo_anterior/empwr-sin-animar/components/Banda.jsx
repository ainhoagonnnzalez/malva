// Banda.jsx
// Franja con frases de la marca que se desplazan sin parar de derecha a izquierda.
// El texto va dos veces seguido: cuando la primera copia sale por la izquierda,
// la segunda ocupa su sitio y la animación vuelve a empezar sin que se note el salto.
import "./Banda.css";

const FRASES = ["Fuerza sin prisa", "Respira", "Muévete con calma", "Pilates en Gràcia"];

function Banda() {
  const grupo = (
    <div className="banda__grupo">
      {FRASES.map((frase) => (
        <span key={frase}>
          {frase}
          <span className="banda__estrella" aria-hidden="true">
            ✶
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="banda" aria-label={FRASES.join(", ")}>
      <div className="banda__pista" aria-hidden="true">
        {grupo}
        {grupo}
      </div>
    </div>
  );
}

export default Banda;
