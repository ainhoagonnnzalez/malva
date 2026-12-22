// ScrollArriba.jsx
// Al cambiar de página, React Router no sube solo: lo hacemos aquí.
import { useEffect } from "react";
import { useLocation } from "react-router";

function ScrollArriba() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // no pinta nada
}

export default ScrollArriba;
