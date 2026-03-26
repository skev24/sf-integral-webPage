// ============================================================
//  App.jsx — Componente raíz
//  Aquí se ensamblan todas las secciones de la página.
//  Para agregar o quitar secciones, edita este archivo.
// ============================================================
import "./styles/variables.css";

import Navbar   from "./components/Navbar";
import Hero     from "./components/Hero";
import Features from "./components/Features";
import Productos from "./components/Productos";
import Footer   from "./components/Footer";

// Secciones futuras (descomenta cuando las crees):
// import Nosotros from "./components/Nosotros";
// import Contacto from "./components/Contacto";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Productos />

      {/* <Nosotros />  ← agrega aquí cuando esté lista */}
      {/* <Contacto />  ← agrega aquí cuando esté lista */}

      <Footer />
    </>
  );
}
