// CabeceraPagina.jsx
// Título de cada página interior: ruta pequeña, titular y una entradilla a la derecha.
import "./CabeceraPagina.css";

function CabeceraPagina({ etiqueta, titulo, children }) {
  return (
    <header className="cabecera-pagina">
      <div>
        <p className="etiqueta">{etiqueta}</p>
        <h1 className="titular">{titulo}</h1>
      </div>
      {children && <div className="cabecera-pagina__intro">{children}</div>}
    </header>
  );
}

export default CabeceraPagina;
