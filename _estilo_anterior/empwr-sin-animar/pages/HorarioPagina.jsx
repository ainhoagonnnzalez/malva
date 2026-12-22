// HorarioPagina.jsx
// Horario completo de la semana con reservas.
import CabeceraPagina from "../components/CabeceraPagina";
import Horario from "../components/Horario";

function HorarioPagina() {
  return (
    <>
      <CabeceraPagina etiqueta="Horario" titulo="Reserva tu clase">
        <p>
          Elige el día y reserva tu plaza. Puedes cancelar sin coste hasta 12 horas antes. Los cuadrados te dicen
          cuántas plazas quedan.
        </p>
      </CabeceraPagina>

      <section className="seccion">
        <Horario />
      </section>
    </>
  );
}

export default HorarioPagina;
