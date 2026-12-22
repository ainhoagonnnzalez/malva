// Hero.jsx
// Portada partida en dos fotos, con el titular enorme encima.
// Las fotos van como fondo en Hero.css (clases hero__foto--1 y --2).
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero__fotos">
        <div className="hero__foto hero__foto--1" role="img" aria-label="Alumna haciendo pilates en el estudio"></div>
        <div className="hero__foto hero__foto--2" role="img" aria-label="Sala de reformer de Malva"></div>
      </div>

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