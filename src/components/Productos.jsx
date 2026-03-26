// ============================================================
//  components/Productos.jsx
//
//  Los productos vienen de src/data/productos.js
//  Cuando conectes Supabase, reemplaza PRODUCTOS_DESTACADOS
//  por el resultado de tu query — el resto del componente
//  funciona igual sin tocar nada más.
// ============================================================
import { PRODUCTOS_DESTACADOS } from "../data/productos";

// ── Textos de la sección ──
const SECCION_TITULO  = "Nuestros Productos Destacados";
const BTN_VER_MAS     = "Ver Más Productos";

export default function Productos() {
  function handleVerMas() {
    // TODO: navegar a página de productos o cargar desde Supabase
    alert("Próximamente: catálogo completo desde Supabase 🚀");
  }

  return (
    <section id="productos" style={styles.section}>
      {/* Título */}
      <h2 style={styles.titulo}>{SECCION_TITULO}</h2>
      <div style={styles.divisor}>
        <span style={styles.lineaDivisor} />
        <span style={styles.lineaDivisor} />
      </div>

      {/* Grid de productos */}
      <div style={styles.grid}>
        {PRODUCTOS_DESTACADOS.map((prod) => (
          <ProductoCard key={prod.id} producto={prod} />
        ))}
      </div>

      {/* Botón ver más */}
      <div style={styles.footer}>
        <button style={styles.btnVerMas} onClick={handleVerMas}>
          {BTN_VER_MAS}
        </button>
      </div>
    </section>
  );
}

// ── Tarjeta individual de producto ──
function ProductoCard({ producto }) {
  const { nombre, precio, imagenLocal, imagenUrl, alt } = producto;

  return (
    <div style={styles.card}>
      <div style={styles.imgWrap}>
        <img
          // imagenLocal tiene prioridad si está definida
          src={imagenLocal || imagenUrl}
          alt={alt}
          style={styles.img}
        />
      </div>
      <div style={styles.info}>
        <p style={styles.nombre}>{nombre}</p>
        {precio && precio !== "₡ —" && (
          <p style={styles.precio}>{precio}</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  section: {
    padding: "3.5rem 2.5rem",
    background: "#fff",
  },
  titulo: {
    fontFamily: "var(--font-titulo)",
    fontStyle: "italic",
    fontSize: "2rem",
    color: "var(--verde-oscuro)",
    textAlign: "center",
    marginBottom: ".5rem",
  },
  divisor: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    marginBottom: "2.2rem",
  },
  lineaDivisor: {
    display: "block",
    width: "120px",
    height: "1px",
    background: "#ccc",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "1.5rem",
    marginBottom: "2.5rem",
  },
  card: {
    borderRadius: "var(--radio-card)",
    overflow: "hidden",
    boxShadow: "var(--sombra-card)",
    background: "#fff",
    transition: "transform .2s, box-shadow .2s",
    cursor: "pointer",
  },
  imgWrap: {
    width: "100%",
    paddingTop: "75%",
    position: "relative",
    overflow: "hidden",
  },
  img: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  info: {
    padding: ".9rem 1rem",
    textAlign: "center",
  },
  nombre: {
    fontWeight: 800,
    fontSize: ".95rem",
    color: "var(--texto)",
  },
  precio: {
    fontSize: ".85rem",
    color: "var(--naranja)",
    fontWeight: 700,
    marginTop: ".25rem",
  },
  footer: {
    display: "flex",
    justifyContent: "center",
    borderTop: "1px solid #eee",
    paddingTop: "1.5rem",
  },
  btnVerMas: {
    background: "var(--naranja)",
    color: "#fff",
    fontFamily: "var(--font-cuerpo)",
    fontWeight: 800,
    fontSize: ".95rem",
    padding: ".8rem 2.8rem",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
  },
};
