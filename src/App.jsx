// App.jsx
// Navbar y pie fijos; en medio, la página que toque según la URL.
import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Pie from "./components/Pie";
import ScrollArriba from "./components/ScrollArriba";
import Inicio from "./pages/Inicio";
import ClasesPagina from "./pages/ClasesPagina";
import ClaseDetalle from "./pages/ClaseDetalle";
import HorarioPagina from "./pages/HorarioPagina";
import Precios from "./pages/Precios";
import Estudio from "./pages/Estudio";
import Contacto from "./pages/Contacto";
import Entrar from "./pages/Entrar";
import MisReservas from "./pages/MisReservas";
import NoEncontrada from "./pages/NoEncontrada";
// Al final: los ajustes de móvil ganan a los estilos de ordenador
import "./movil.css";

function App() {
  return (
    <>
      <ScrollArriba />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/clases" element={<ClasesPagina />} />
          <Route path="/clases/:slug" element={<ClaseDetalle />} />
          <Route path="/horario" element={<HorarioPagina />} />
          <Route path="/precios" element={<Precios />} />
          <Route path="/estudio" element={<Estudio />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/entrar" element={<Entrar />} />
          <Route path="/mis-reservas" element={<MisReservas />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <Pie />
    </>
  );
}

export default App;
