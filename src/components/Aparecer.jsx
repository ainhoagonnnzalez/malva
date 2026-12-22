// Aparecer.jsx
// Envuelve un bloque para que entre suavemente (sube y se hace visible)
// cuando llega a la pantalla al hacer scroll.
// IntersectionObserver avisa cuando el elemento entra en la pantalla; entonces
// le añadimos la clase "visible" y el CSS hace la animación (ver index.css).
//
// Props:
//   como     -> etiqueta HTML que se pinta ("div" por defecto, "article", "li"...)
//   retraso  -> segundos de espera, para que varias tarjetas entren una detrás de otra
import { useEffect, useRef, useState } from "react";

function Aparecer({ como: Etiqueta = "div", retraso = 0, className = "", children, ...resto }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const elemento = ref.current;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true);
          observador.disconnect(); // solo una vez: no vuelve a esconderse al subir
        }
      },
      { threshold: 0.15 } // cuando se ve un 15 % del bloque
    );
    observador.observe(elemento);
    return () => observador.disconnect(); // limpieza al cambiar de página
  }, []);

  return (
    <Etiqueta
      ref={ref}
      className={`aparecer ${visible ? "visible" : ""} ${className}`}
      style={{ transitionDelay: `${retraso}s` }}
      {...resto}
    >
      {children}
    </Etiqueta>
  );
}

export default Aparecer;
