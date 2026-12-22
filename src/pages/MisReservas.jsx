// MisReservas.jsx
// Las clases que ha reservado la usuaria, con la opción de cancelar (hasta 12 h antes).
import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router";
import CabeceraPagina from "../components/CabeceraPagina";
import Aparecer from "../components/Aparecer";
import { useSesion } from "../context/sesion";
import api from "../api";
import "./Cuenta.css";

const DIAS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

// Ordenamos por día de la semana y luego por hora
const ordenar = (a, b) => DIAS.indexOf(a.clase.dia) - DIAS.indexOf(b.clase.dia) || a.clase.hora.localeCompare(b.clase.hora);

function MisReservas() {
  const { usuaria, comprobando, salir } = useSesion();
  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [aviso, setAviso] = useState("");
  const [confirmando, setConfirmando] = useState(null); // id de la reserva que se va a cancelar

  useEffect(() => {
    if (!usuaria) return;
    api
      .get("/reservas")
      .then((respuesta) => setReservas(respuesta.data.sort(ordenar)))
      .catch(() => setAviso("No se han podido cargar tus reservas."))
      .finally(() => setCargando(false));
  }, [usuaria]);

  // Mientras comprobamos el token guardado no sabemos si hay sesión
  if (comprobando) return <p className="seccion">Cargando…</p>;
  if (!usuaria) return <Navigate to="/entrar?volver=/mis-reservas" replace />;

  async function cancelar(id) {
    setAviso("");
    setConfirmando(null);
    try {
      await api.delete(`/reservas/${id}`);
      setReservas((anteriores) => anteriores.filter((reserva) => reserva._id !== id));
      setAviso("Reserva cancelada. La plaza vuelve a estar libre.");
    } catch (err) {
      setAviso(err.response?.data?.mensaje || "No se ha podido cancelar.");
    }
  }

  return (
    <>
      <CabeceraPagina etiqueta="Tu cuenta" titulo={<>Mis <em>reservas</em></>}>
        <p>
          Hola, {usuaria.nombre}. Estas son tus clases de la semana. Recuerda: pagas en recepción el día de la clase y
          puedes cancelar hasta 12 horas antes.
        </p>
      </CabeceraPagina>

      <section className="seccion">
        {aviso && <p className="horario__aviso">{aviso}</p>}
        {cargando && <p className="horario__estado">Cargando reservas…</p>}

        {!cargando && reservas.length === 0 && (
          <div className="reservas__vacio">
            <p>Todavía no tienes ninguna clase reservada.</p>
            <Link to="/horario" className="boton">
              Ver horario
            </Link>
          </div>
        )}

        <ul className="reservas">
          {reservas.map(({ _id, clase }, i) => (
            <Aparecer como="li" key={_id} className="reserva" retraso={i * 0.08}>
              <span className="reserva__cuando">
                <small>{clase.dia}</small>
                {clase.hora}
              </span>
              <div className="reserva__info">
                <h3>{clase.nombre}</h3>
                <p>
                  {clase.duracion} min · {clase.instructora} · Pago en recepción
                </p>
              </div>
              {confirmando === _id ? (
                <div className="reserva__confirmar">
                  <span>¿Cancelar esta clase?</span>
                  <button className="boton" onClick={() => cancelar(_id)}>
                    Sí, cancelar
                  </button>
                  <button className="enlace" onClick={() => setConfirmando(null)}>
                    No
                  </button>
                </div>
              ) : (
                <button className="enlace" onClick={() => setConfirmando(_id)}>
                  Cancelar reserva
                </button>
              )}
            </Aparecer>
          ))}
        </ul>

        <button className="enlace cuenta__salir" onClick={salir}>
          Cerrar sesión
        </button>
      </section>
    </>
  );
}

export default MisReservas;
