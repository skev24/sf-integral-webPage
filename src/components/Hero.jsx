// ============================================================
//  components/Hero.jsx
//
//  Para cambiar la imagen de fondo:
//    Opción A (recomendada): pon tu imagen en src/assets/
//      y cambia la línea de import abajo.
//    Opción B: cambia HERO_IMAGE_URL por una URL externa.
// ============================================================

// ── Opción A: imagen local (descomenta y ajusta el nombre)
// import heroImg from "../assets/hero.jpg";

// ── Opción B: URL externa (activa por defecto)
const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1400&q=80";

// ── Textos del Hero — cámbialos aquí ──
const HERO_TITULO   = "Frescura y Calidad Todos los Días";
const HERO_SUBTITULO = "Tu frutería de confianza en el corazón de la comunidad";
const HERO_BTN_TEXTO = "Ver Productos";

export default function Hero() {
  function handleVerProductos() {
    // TODO: conectar con sección de productos o página dedicada
    document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="inicio" style={styles.hero}>
      {/* Fondo */}
      <div
        style={{
          ...styles.heroBg,
          // Si usas imagen local cambia esto por: backgroundImage: `url(${heroImg})`
          backgroundImage: `url(${HERO_IMAGE_URL})`,
        }}
      />
      <div style={styles.overlay} />

      {/* Contenido */}
      <div style={styles.content}>
        <h1 style={styles.titulo}>{HERO_TITULO}</h1>
        <p style={styles.subtitulo}>{HERO_SUBTITULO}</p>
        <button style={styles.btn} onClick={handleVerProductos}>
          {HERO_BTN_TEXTO}
        </button>
      </div>
    </section>
  );
}

const styles = {
  hero: {
    position: "relative",
    height: "500px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    overflow: "hidden",
  },
  heroBg: {
    position: "absolute",
    inset: 0,
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to bottom, rgba(0,0,0,.2) 0%, rgba(0,0,0,.52) 100%)",
  },
  content: {
    position: "relative",
    zIndex: 2,
    maxWidth: "680px",
    padding: "0 1.5rem",
  },
  titulo: {
    fontFamily: "var(--font-titulo)",
    fontStyle: "italic",
    fontSize: "clamp(1.9rem, 4.5vw, 3.1rem)",
    color: "#fff",
    textShadow: "0 2px 12px rgba(0,0,0,.5)",
    marginBottom: ".8rem",
    lineHeight: 1.2,
  },
  subtitulo: {
    color: "rgba(255,255,255,.92)",
    fontSize: "1.05rem",
    marginBottom: "1.8rem",
    textShadow: "0 1px 6px rgba(0,0,0,.4)",
  },
  btn: {
    background: "var(--naranja)",
    color: "#fff",
    fontFamily: "var(--font-cuerpo)",
    fontWeight: 800,
    fontSize: "1rem",
    padding: ".85rem 2.4rem",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    boxShadow: "0 4px 16px rgba(0,0,0,.3)",
    transition: "background .2s, transform .15s",
  },
};
