// Precios.jsx
// Cuotas mensuales en tres columnas (la del medio destacada) y tabla de clases sueltas.
import { Link } from "react-router";
import CabeceraPagina from "../components/CabeceraPagina";
import Banda from "../components/Banda";
import Aparecer from "../components/Aparecer";
import { PLANES, SUELTAS } from "../data/precios";
import "./Precios.css";

function Precios() {
  return (
    <>
      <CabeceraPagina etiqueta="Precios" titulo={
          <>
            Precios <span className="circulo">claros</span>
          </>
        }>
        <p>Sin matrícula ni permanencia. Puedes cambiar de cuota o darte de baja avisando antes del día 25.</p>
      </CabeceraPagina>

      <Banda frases={["Sin matrícula", "Sin permanencia", "Primera clase 15 €"]} pequena />

      <section className="seccion">
        <h2 className="precios__subtitulo">Cuotas mensuales</h2>

        <div className="planes">
          {PLANES.map((plan, i) => (
            <Aparecer
              como="article"
              key={plan.nombre}
              className={`plan ${plan.destacado ? "plan--destacado" : ""}`}
              retraso={i * 0.12}
            >
              {plan.destacado && <span className="plan__marca">El más elegido</span>}
              <h3>{plan.nombre}</h3>
              <p className="plan__detalle">{plan.detalle}</p>
              <p className="plan__precio">
                {plan.precio} €<small> / mes</small>
              </p>
              <ul>
                {plan.incluye.map((linea) => (
                  <li key={linea}>{linea}</li>
                ))}
              </ul>
              <Link to="/contacto" className={`boton ${plan.destacado ? "boton--claro" : ""}`}>
                Apuntarme
              </Link>
            </Aparecer>
          ))}
        </div>
      </section>

      <Aparecer como="section" className="seccion precios__sueltas">
        <h2 className="precios__subtitulo">Clases sueltas y bonos</h2>
        <ul>
          {SUELTAS.map((tarifa) => (
            <li key={tarifa.nombre}>
              <span>{tarifa.nombre}</span>
              <strong>{tarifa.precio} €</strong>
            </li>
          ))}
        </ul>
        <p className="precios__nota">Precios con IVA incluido. Las clases sueltas se pagan al reservar.</p>
      </Aparecer>
    </>
  );
}

export default Precios;
