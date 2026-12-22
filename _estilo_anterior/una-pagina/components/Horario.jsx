// Horario.jsx
// Pide las clases al backend, las filtra por día y permite reservar plaza.
import { useEffect, useState } from "react";
import api from "../api";
import "./Horario.css";

const DIAS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

function Horario() {
  const [clases, setClases] = useState([]);
  const [diaActivo, setDiaActivo] = useState("lunes");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  // Al cargar la sección, pedimos todas las clases una sola vez
  useEffect(() => {
    async function cargarClases() {
      try {
        const respuesta = await api.get("/clases");
        setClases(respuesta.data);
      } catch {
        setError("No se ha podido cargar el horario. ¿Está encendido el servidor?");
      } finally {
        setCargando(false);
      }
    }
    cargarClases();
  }, []);

  async function reservar(id) {
    setAviso("");
    try {
      const respuesta = await api.post(`/clases/${id}/reservar`);
      // Cambiamos solo la clase reservada por la versión nueva que devuelve el servidor
      setClases((anteriores) =>
        anteriores.map((clase) => (clase._id === id ? respuesta.data : clase))
      );
      setAviso(`Plaza reservada: ${respuesta.data.nombre}, ${respuesta.data.dia} a las ${respuesta.data.hora}.`);
    } catch (err) {
      // Si el servidor responde 409, la clase se ha llenado mientras mirabas
      setAviso(err.response?.data?.mensaje || "No se ha podido reservar.");
    }
  }

  const clasesDelDia = clases.filter((clase) => clase.dia === diaActivo);

  return (
    <section className="horario" id="horario">
      <div className="horario__cabecera">
        <h2 className="titular">Horario</h2>
        <p>Reserva tu plaza aquí. Puedes cancelar sin coste hasta 12 horas antes de la clase.</p>
      </div>

      <div className="horario__dias">
        {DIAS.map((dia) => (
          <button
            key={dia}
            className={dia === diaActivo ? "activo" : ""}
            onClick={() => setDiaActivo(dia)}
          >
            {dia}
          </button>
        ))}
      </div>

      {aviso && <p className="horario__aviso">{aviso}</p>}
      {cargando && <p className="horario__estado">Cargando clases…</p>}
      {error && <p className="horario__estado">{error}</p>}

      {!cargando && !error && (
        <ul className="horario__lista">
          {clasesDelDia.length === 0 && <li className="horario__estado">No hay clases este día.</li>}

          {clasesDelDia.map((clase) => {
            const llena = clase.plazasLibres === 0;
            return (
              <li key={clase._id} className="horario__clase">
                <span className="horario__hora">{clase.hora}</span>

                <div className="horario__info">
                  <h3>{clase.nombre}</h3>
                  <p>
                    {clase.nivel} · {clase.duracion} min · {clase.instructora}
                  </p>
                </div>

                {/* Un cuadrado por plaza: relleno = ocupada */}
                <div className="horario__plazas" aria-label={`${clase.plazasLibres} plazas libres`}>
                  <div className="horario__cuadros">
                    {Array.from({ length: clase.plazasTotales }, (_, i) => (
                      <span key={i} className={i < clase.plazasOcupadas ? "ocupada" : ""}></span>
                    ))}
                  </div>
                  <small>{llena ? "Completa" : `${clase.plazasLibres} libres`}</small>
                </div>

                <button className="boton" disabled={llena} onClick={() => reservar(clase._id)}>
                  {llena ? "Completa" : "Reservar"}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default Horario;
