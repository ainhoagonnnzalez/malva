// ClasesPagina.jsx
// Todas las disciplinas y una explicación de los niveles.
import CabeceraPagina from "../components/CabeceraPagina";
import Clases from "../components/Clases";
import Banda from "../components/Banda";
import Aparecer from "../components/Aparecer";
import "./ClasesPagina.css";

const NIVELES = [
  {
    nombre: "Inicial",
    texto: "Nunca has hecho pilates o hace mucho que no. Vamos despacio y explicamos cada ejercicio.",
  },
  {
    nombre: "Intermedio",
    texto: "Llevas unos meses viniendo y conoces la máquina. Encadenamos ejercicios y subimos la resistencia.",
  },
  {
    nombre: "Avanzado",
    texto: "Dominas el método. Ritmo alto, ejercicios complejos y menos pausas entre series.",
  },
];

function ClasesPagina() {
  return (
    <>
      <CabeceraPagina etiqueta="Clases" titulo={
          <>
            Nuestras <span className="circulo">clases</span>
          </>
        }>
        <p>
          Todas las clases son en grupos pequeños y las dan instructoras certificadas. Pulsa en una para ver en
          qué consiste, para quién es y cuándo hay plazas.
        </p>
      </CabeceraPagina>

      <Banda frases={["Reformer", "Mat", "Barre", "Grupos de 8", "Todos los niveles"]} pequena />

      <section className="seccion">
        <Clases />
      </section>

      <section className="niveles seccion">
        <h2 className="titular">
          Tres <em>niveles</em>
        </h2>
        <ul className="niveles__lista">
          {NIVELES.map((nivel, i) => (
            <Aparecer como="li" key={nivel.nombre} retraso={i * 0.12}>
              <h3>{nivel.nombre}</h3>
              <p>{nivel.texto}</p>
            </Aparecer>
          ))}
        </ul>
      </section>
    </>
  );
}

export default ClasesPagina;
