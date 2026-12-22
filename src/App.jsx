// App.jsx
// De momento la web es una sola página con varias secciones.
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Clases from "./components/Clases";
import Horario from "./components/Horario";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Clases />
        <Horario />
      </main>
    </>
  );
}

export default App;