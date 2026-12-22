// Horario.jsx
// Pide las clases al backend y permite reservar plaza.
// - Sin props: pestañas por día (página Horario).
// - Con la prop "tipo" (por ejemplo "Reformer"): solo esas clases, toda la semana, sin pestañas.
import { useEffect, useState } from "react";
import api from "../api";
import "./Horario.css";

const DIAS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

function Horario({ tipo }) {
  const [clases, setClases] = useState([]);
  const [diaActivo, setDiaActivo] = useState("lunes");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  // Pedimos las clases al cargar, y otra vez si cambia el tipo
  useEffect(() => {
    async function cargarClases() {
      try {
        // params añade ?tipo=Reformer a la URL solo si tipo tiene valor
        const respuesta = await api.get("/clases", { params: { tipo } });
        setClases(respuesta.data);
      } catch {
        setError("No se ha podido cargar el horario. ¿Está encendido el servidor?");
      } finally {
        setCargando(false);
      }
    }
    cargarClases();
  }, [tipo]);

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

  // Con tipo enseñamos toda la semana; sin tipo, solo el día elegido
  const clasesVisibles = tipo ? clases : clases.filter((clase) => clase.dia === diaActivo);

  return (
    <div className="horario">
      {!tipo && (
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
      )}

      {aviso && <p className="horario__aviso">{aviso}</p>}
      {cargando && <p className="horario__estado">Cargando clases…</p>}
      {error && <p className="horario__estado">{error}</p>}

      {!cargando && !error && (
        <ul className="horario__lista">
          {clasesVisibles.length === 0 && <li className="horario__estado">No hay clases este día.</li>}

          {clasesVisibles.map((clase) => {
            const llena = clase.plazasLibres === 0;
            return (
              <li key={clase._id} className="horario__clase">
                <span className="horario__hora">
                  {tipo && <small>{clase.dia}</small>}
                  {clase.hora}
                </span>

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
    </div>
  );
}

export default Horario;
