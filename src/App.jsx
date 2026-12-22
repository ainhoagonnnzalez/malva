// App.jsx
// De momento la web es una sola página con varias secciones.
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Clases from "./components/Clases";
import PrimeraVez from "./components/PrimeraVez";
import Horario from "./components/Horario";
import Pie from "./components/Pie";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Clases />
        <PrimeraVez />
        <Horario />
      </main>
      <Pie />
    </>
  );
}

export default App;
