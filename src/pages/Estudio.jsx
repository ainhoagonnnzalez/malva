// Estudio.jsx
// Quiénes somos: el espacio y el equipo de instructoras.
import CabeceraPagina from "../components/CabeceraPagina";
import Banda from "../components/Banda";
import Aparecer from "../components/Aparecer";
import EQUIPO from "../data/equipo";
import "./Estudio.css";

function Estudio() {
  return (
    <>
      <CabeceraPagina etiqueta="Estudio" titulo={
          <>
            Sobre <span className="circulo">Malva</span>
          </>
        }>
        <p>
          Abrimos en 2021 en una antigua tienda de telas de Gràcia. Queríamos un estudio pequeño, con luz natural y
          sin prisas, donde la instructora sepa tu nombre.
        </p>
      </CabeceraPagina>

      <section className="espacio seccion">
        <Aparecer className="espacio__foto espacio__foto--1" role="img" aria-label="Alumna trabajando con las cintas del reformer"></Aparecer>
        <Aparecer className="espacio__texto" retraso={0.12}>
          <h2>
            El <span className="subrayado">espacio</span>
          </h2>
          <p>
            Una sala de 90 m² con 8 reformers, barra de ballet y material para Mat. Vestuario con duchas,
            taquillas y todo lo necesario para venir antes o después del trabajo.
          </p>
          <ul>
            <li>8 reformers</li>
            <li>Duchas y vestuario</li>
            <li>Toallas incluidas</li>
            <li>A 2 minutos del metro Fontana (L3)</li>
          </ul>
        </Aparecer>
        <Aparecer
          className="espacio__foto espacio__foto--2"
          retraso={0.24}
          role="img"
          aria-label="Alumna en el reformer, con la sala al fondo"
        ></Aparecer>
      </section>

      <Banda frases={["Luz natural", "Grupos pequeños", "Sin prisas", "Desde 2021"]} oscura inversa />

      <section className="seccion equipo">
        <div className="seccion__cabecera">
          <h2 className="titular">
            El <em>equipo</em>
          </h2>
          <p>Todas tenemos la certificación completa de pilates y nos seguimos formando cada año.</p>
        </div>

        <div className="equipo__lista">
          {EQUIPO.map((persona, i) => (
            <Aparecer como="article" key={persona.nombre} className="persona" retraso={i * 0.12}>
              {/* Marco que recorta + foto dentro, como en las tarjetas de clases */}
              <div className="persona__marco">
                <div
                  className="persona__foto"
                  style={{ backgroundImage: `url(${persona.foto})`, backgroundPosition: persona.enfoque }}
                  role="img"
                  aria-label={`Retrato de ${persona.nombre}`}
                ></div>
                <span className="persona__inicial" aria-hidden="true">
                  {persona.nombre[0]}
                </span>
              </div>
              <h3>{persona.nombre}</h3>
              <p className="persona__rol">{persona.rol}</p>
              <p>{persona.bio}</p>
            </Aparecer>
          ))}
        </div>
      </section>
    </>
  );
}

export default Estudio;
