// Estudio.jsx
// Quiénes somos: el espacio y el equipo de instructoras.
import CabeceraPagina from "../components/CabeceraPagina";
import EQUIPO from "../data/equipo";
import "./Estudio.css";

function Estudio() {
  return (
    <>
      <CabeceraPagina etiqueta="Estudio" titulo="Sobre Malva">
        <p>
          Abrimos en 2021 en una antigua tienda de telas de Gràcia. Queríamos un estudio pequeño, con luz natural y
          sin prisas, donde la instructora sepa tu nombre.
        </p>
      </CabeceraPagina>

      <section className="espacio seccion">
        <div className="espacio__foto espacio__foto--1" role="img" aria-label="Alumna trabajando con las cintas del reformer"></div>
        <div className="espacio__texto">
          <h2>El espacio</h2>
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
        </div>
        <div className="espacio__foto espacio__foto--2" role="img" aria-label="Alumna en el reformer, con la sala al fondo"></div>
      </section>

      <section className="seccion equipo">
        <div className="seccion__cabecera">
          <h2 className="titular">
            El <em>equipo</em>
          </h2>
          <p>Todas tenemos la certificación completa de pilates y nos seguimos formando cada año.</p>
        </div>

        <div className="equipo__lista">
          {EQUIPO.map((persona) => (
            <article key={persona.nombre} className="persona">
              {/* Sin fotos del equipo: usamos la inicial como marca */}
              <div className="persona__inicial" aria-hidden="true">
                {persona.nombre[0]}
              </div>
              <h3>{persona.nombre}</h3>
              <p className="persona__rol">{persona.rol}</p>
              <p>{persona.bio}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default Estudio;
