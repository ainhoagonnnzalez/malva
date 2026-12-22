// HorarioPagina.jsx
// Horario completo de la semana con reservas.
import CabeceraPagina from "../components/CabeceraPagina";
import Horario from "../components/Horario";
import Banda from "../components/Banda";

function HorarioPagina() {
  return (
    <>
      <CabeceraPagina etiqueta="Horario" titulo={
          <>
            Reserva tu <em>clase</em>
          </>
        }>
        <p>
          Elige el día y reserva tu plaza con tu cuenta. El pago se hace en recepción el día de la clase. Puedes
          cancelar sin coste hasta 12 horas antes.
        </p>
      </CabeceraPagina>

      <Banda frases={["Cancela hasta 12 h antes", "Lunes a sábado", "Primera clase 15 €"]} oscura pequena />

      <section className="seccion">
        <Horario />
      </section>
    </>
  );
}

export default HorarioPagina;
