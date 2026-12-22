// Contacto.jsx
// Formulario de contacto (de momento solo en el navegador), datos y preguntas frecuentes.
import { useState } from "react";
import CabeceraPagina from "../components/CabeceraPagina";
import Banda from "../components/Banda";
import Aparecer from "../components/Aparecer";
import "./Contacto.css";

const PREGUNTAS = [
  {
    pregunta: "¿Puedo venir si nunca he hecho pilates?",
    respuesta: "Sí. Reserva una clase de nivel Inicial o la primera de Reformer a 15 €. Te explicamos todo antes de empezar.",
  },
  {
    pregunta: "¿Qué tengo que traer?",
    respuesta: "Ropa cómoda y calcetines antideslizantes. Toallas, agua y taquillas están incluidas.",
  },
  {
    pregunta: "¿Puedo hacer pilates si estoy embarazada?",
    respuesta: "Sí, en las clases de Prenatal con Marta. Necesitamos el visto bueno de tu ginecóloga o matrona.",
  },
  {
    pregunta: "¿Cómo cancelo una reserva?",
    respuesta: "Desde Mis reservas, hasta 12 horas antes y sin coste. Si cancelas más tarde, la clase cuenta como hecha.",
  },
  {
    pregunta: "¿Cómo se paga?",
    respuesta: "En recepción, el día de tu clase, con tarjeta o efectivo. En la web solo reservas la plaza.",
  },
];

const VACIO = { nombre: "", email: "", motivo: "Información general", mensaje: "" };

function Contacto() {
  const [datos, setDatos] = useState(VACIO);
  const [enviado, setEnviado] = useState(false);

  // Un solo manejador para todos los campos, usando su atributo name
  function cambiar(evento) {
    const { name, value } = evento.target;
    setDatos({ ...datos, [name]: value });
  }

  function enviar(evento) {
    evento.preventDefault();
    // Más adelante: enviarlo al backend y mandar un email con Nodemailer
    setEnviado(true);
    setDatos(VACIO);
  }

  return (
    <>
      <CabeceraPagina etiqueta="Contacto" titulo={
          <>
            <em>Hablemos</em>
          </>
        }>
        <p>Escríbenos o pásate por recepción. Respondemos en menos de 24 horas laborables.</p>
      </CabeceraPagina>

      <Banda frases={["Carrer de Verdi 32", "Gràcia", "Metro Fontana L3", "@malva.pilates"]} pequena />

      <section className="contacto seccion">
        {enviado ? (
          <div className="contacto__gracias">
            <h2>Gracias, te hemos recibido</h2>
            <p>Te responderemos por email lo antes posible.</p>
            <button className="enlace" onClick={() => setEnviado(false)}>
              Enviar otro mensaje
            </button>
          </div>
        ) : (
          <form className="contacto__form" onSubmit={enviar}>
            <label>
              Nombre
              <input name="nombre" value={datos.nombre} onChange={cambiar} required />
            </label>
            <label>
              Email
              <input type="email" name="email" value={datos.email} onChange={cambiar} required />
            </label>
            <label>
              Motivo
              <select name="motivo" value={datos.motivo} onChange={cambiar}>
                <option>Información general</option>
                <option>Clases privadas</option>
                <option>Cuotas y bonos</option>
                <option>Embarazo o lesiones</option>
              </select>
            </label>
            <label>
              Mensaje
              <textarea name="mensaje" rows="5" value={datos.mensaje} onChange={cambiar} required></textarea>
            </label>
            <button type="submit" className="boton">
              Enviar mensaje
            </button>
          </form>
        )}

        <Aparecer como="aside" className="contacto__datos" retraso={0.12}>
          <div>
            <h3>Dirección</h3>
            <p>
              Carrer de Verdi 32, 08012 Barcelona
              <br />
              Metro Fontana (L3) · Bus V17, 22
            </p>
          </div>
          <div>
            <h3>Recepción</h3>
            <p>
              Lunes a viernes, 8:30 a 21:00
              <br />
              Sábados, 9:30 a 13:00
            </p>
          </div>
          <div>
            <h3>Email e Instagram</h3>
            <p>
              hola@malvapilates.com
              <br />
              @malva.pilates
            </p>
          </div>
        </Aparecer>
      </section>

      <section className="seccion preguntas">
        <h2 className="titular">
          Preguntas <em>frecuentes</em>
        </h2>
        <div>
          {PREGUNTAS.map((item) => (
            // details/summary: desplegable nativo de HTML, sin useState
            <details key={item.pregunta}>
              <summary>{item.pregunta}</summary>
              <p>{item.respuesta}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

export default Contacto;
