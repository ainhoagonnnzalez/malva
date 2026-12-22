// Banda.jsx
// Se usa en varias páginas con frases distintas: <Banda frases={[...]} oscura />
// Franja con frases de la marca que se desplazan sin parar de derecha a izquierda.
// El texto va dos veces seguido: cuando la primera copia sale por la izquierda,
// la segunda ocupa su sitio y la animación vuelve a empezar sin que se note el salto.
import "./Banda.css";

const FRASES = ["Fuerza sin prisa", "Respira", "Muévete con calma", "Pilates en Gràcia"];

// frases   -> lista de textos (si no se pasa, usa FRASES)
// oscura   -> fondo ciruela y letra malva clara
// inversa  -> se mueve de izquierda a derecha
// pequena  -> letra más pequeña, para páginas interiores
function Banda({ frases = FRASES, oscura = false, inversa = false, pequena = false }) {
  const clases = ["banda", oscura && "banda--oscura", inversa && "banda--inversa", pequena && "banda--pequena"]
    .filter(Boolean) // quita los false
    .join(" ");

  const grupo = (
    <div className="banda__grupo">
      {frases.map((frase) => (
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
    <div className={clases} aria-label={frases.join(", ")}>
      <div className="banda__pista" aria-hidden="true">
        {grupo}
        {grupo}
      </div>
    </div>
  );
}

export default Banda;
