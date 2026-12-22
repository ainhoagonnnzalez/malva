// CabeceraPagina.jsx
// Título de cada página interior: ruta pequeña, titular y una entradilla a la derecha.
import Aparecer from "./Aparecer";
import "./CabeceraPagina.css";

function CabeceraPagina({ etiqueta, titulo, children }) {
  return (
    <header className="cabecera-pagina">
      <Aparecer>
        <p className="etiqueta">{etiqueta}</p>
        {/* titulo puede ser texto o JSX con <em> o <span className="circulo"> */}
        <h1 className="titular cabecera-pagina__titular">{titulo}</h1>
      </Aparecer>
      {children && (
        <Aparecer className="cabecera-pagina__intro" retraso={0.15}>
          {children}
        </Aparecer>
      )}
    </header>
  );
}

export default CabeceraPagina;
