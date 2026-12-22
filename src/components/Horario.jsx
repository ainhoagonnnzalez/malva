// Horario.jsx
// Pide las clases al backend y permite reservar plaza (hace falta cuenta; se paga en el centro).
// - Sin props: pestañas por día (página Horario).
// - Con la prop "tipo" (por ejemplo "Reformer"): solo esas clases, toda la semana, sin pestañas.
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import api from "../api";
import { useSesion } from "../context/sesion";
import "./Horario.css";

const DIAS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

function Horario({ tipo }) {
  const [clases, setClases] = useState([]);
  const [diaActivo, setDiaActivo] = useState("lunes");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState(null); // { texto, reservada }
  const [misClases, setMisClases] = useState([]); // ids de las clases que ya tengo reservadas
  const { usuaria } = useSesion();
  const navigate = useNavigate();
  const { pathname } = useLocation();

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

  // Con sesión, pedimos mis reservas para marcar las clases donde ya tengo plaza
  useEffect(() => {
    if (!usuaria) return;
    api
      .get("/reservas")
      .then((respuesta) => setMisClases(respuesta.data.map((reserva) => reserva.clase._id)))
      .catch(() => {});
  }, [usuaria]);

  async function reservar(id) {
    setAviso(null);
    // Sin cuenta no se reserva: vamos a entrar y después volvemos a esta página
    if (!usuaria) {
      navigate(`/entrar?volver=${encodeURIComponent(pathname)}`);
      return;
    }
    try {
      const respuesta = await api.post(`/clases/${id}/reservar`);
      const { clase } = respuesta.data;
      // Cambiamos solo la clase reservada por la versión nueva que devuelve el servidor
      setClases((anteriores) => anteriores.map((c) => (c._id === id ? clase : c)));
      setMisClases((anteriores) => [...anteriores, id]);
      setAviso({
        texto: `Plaza reservada: ${clase.nombre}, ${clase.dia} a las ${clase.hora}. Pagas en recepción el día de la clase.`,
        reservada: true,
      });
    } catch (err) {
      // 409: la clase se ha llenado mientras mirabas o ya tenías plaza
      setAviso({ texto: err.response?.data?.mensaje || "No se ha podido reservar." });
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

      {!usuaria && (
        <p className="horario__nota">
          Para reservar necesitas una cuenta gratuita. <Link to={`/entrar?volver=${encodeURIComponent(pathname)}`}>Entrar o crear cuenta</Link>
        </p>
      )}

      {aviso && (
        <p className="horario__aviso">
          {aviso.texto} {aviso.reservada && <Link to="/mis-reservas">Ver mis reservas</Link>}
        </p>
      )}
      {cargando && <p className="horario__estado">Cargando clases…</p>}
      {error && <p className="horario__estado">{error}</p>}

      {!cargando && !error && (
        <ul className="horario__lista">
          {clasesVisibles.length === 0 && <li className="horario__estado">No hay clases este día.</li>}

          {clasesVisibles.map((clase) => {
            const llena = clase.plazasLibres === 0;
            const mia = misClases.includes(clase._id);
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

                {mia ? (
                  <Link to="/mis-reservas" className="boton boton--hecho">
                    Reservada ✓
                  </Link>
                ) : (
                  <button className="boton" disabled={llena} onClick={() => reservar(clase._id)}>
                    {llena ? "Completa" : "Reservar"}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default Horario;
