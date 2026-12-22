// Estudio.jsx
// Bloque ciruela con el titular, un texto corto y tres fotos del estudio.
// Las fotos van como fondo en Estudio.css.
import "./Estudio.css";

function Estudio() {
  return (
    <section className="estudio">
      <div className="estudio__foto estudio__foto--grande" role="img" aria-label="Sala de reformer de Malva"></div>

      <div className="estudio__texto">
        <h2 className="titular">
          Tu hora <em>de</em> calma
        </h2>
        <p>
          Grupos de 8 personas como máximo, para que la instructora corrija cada postura. Sin espejos que
          distraigan, con luz natural y música baja.
        </p>
        <p>Si nunca has hecho pilates, la primera clase es para conocernos: te enseñamos la máquina y el método.</p>
        <a href="#horario" className="boton boton--claro">
          Ver horario
        </a>
      </div>

      <div className="estudio__fotos-pequenas">
        <div className="estudio__foto estudio__foto--vertical" role="img" aria-label="Alumna en clase de pilates"></div>
        <div className="estudio__foto estudio__foto--detalle" role="img" aria-label="Ejercicio en el reformer"></div>
      </div>
    </section>
  );
}

export default Estudio;