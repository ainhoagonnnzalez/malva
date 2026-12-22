// Inicio.jsx
// Portada: presentación, las tres clases, primera vez y un resumen de precios.
import { Link } from "react-router";
import Hero from "../components/Hero";
import Clases from "../components/Clases";
import PrimeraVez from "../components/PrimeraVez";
import Banda from "../components/Banda";
import Aparecer from "../components/Aparecer";
import "./Inicio.css";

function Inicio() {
  return (
    <>
      <Hero />
      <Banda />

      <section className="seccion">
        <Aparecer className="seccion__cabecera">
          <h2 className="titular">
            Nuestras <span className="circulo">clases</span>
          </h2>
          <p>Tres disciplinas, un mismo método. Si no sabes cuál elegir, empieza por Mat o por un Reformer de iniciación.</p>
        </Aparecer>
        <Clases />
      </section>

      <PrimeraVez />

      <Aparecer como="section" className="inicio-precios seccion">
        <div>
          <p className="etiqueta">Precios</p>
          <h2 className="titular">
            Desde <span className="circulo">15 €</span>
          </h2>
        </div>
        <div className="inicio-precios__texto">
          <p>
            Tu primera clase de Reformer cuesta 15 €. Después eliges: clases sueltas, bonos o una cuota mensual
            desde 85 €.
          </p>
          <Link to="/precios" className="boton">
            Ver todos los precios
          </Link>
        </div>
      </Aparecer>
    </>
  );
}

export default Inicio;
