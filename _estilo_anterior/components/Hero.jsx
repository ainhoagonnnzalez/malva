// Hero.jsx
// Portada a pantalla completa con la foto de fondo y el titular enorme encima.
// La foto va como fondo en Hero.css (.hero__foto).
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero__foto" role="img" aria-label="Clase de pilates en el estudio Malva"></div>

      <div className="hero__texto">
        <h1 className="titular">
          Muévete <em>con</em> calma
        </h1>
        <p>Reformer, Mat y Barre en grupos pequeños, en el corazón de Barcelona.</p>
        <a href="#horario" className="boton">
          Reserva tu primera clase
        </a>
      </div>
    </section>
  );
}

export default Hero;