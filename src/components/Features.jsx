// ============================================================
//  components/Features.jsx
//
//  Cambia los textos e íconos editando FEATURES_DATA abajo.
//  Los íconos son emojis — puedes reemplazarlos por SVGs
//  o una librería como react-icons si prefieres.
// ============================================================

const FEATURES_DATA = [
  {
    id: 1,
    icono: "🧺",
    titulo: "Gran Variedad de Frutas",
    descripcion: "Las frutas más frescas y deliciosas todos los días.",
  },
  {
    id: 2,
    icono: "💰",
    titulo: "Precios Increíbles",
    descripcion: "Ofertas y descuentos que te encantarán.",
  },
  {
    id: 3,
    icono: "🚚",
    titulo: "Servicio a Domicilio",
    descripcion: "Llevamos la frescura hasta tu puerta.",
  },
];

export default function Features() {
  return (
    <section style={styles.section}>
      {FEATURES_DATA.map((f, i) => (
        <div
          key={f.id}
          style={{
            ...styles.card,
            borderRight: i < FEATURES_DATA.length - 1
              ? "1px solid #ddd"
              : "none",
          }}
        >
          <span style={styles.icono}>{f.icono}</span>
          <h3 style={styles.titulo}>{f.titulo}</h3>
          <p style={styles.desc}>{f.descripcion}</p>
        </div>
      ))}
    </section>
  );
}

const styles = {
  section: {
    background: "var(--gris-suave)",
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
  },
  card: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    padding: "2.5rem 1.8rem",
  },
  icono: {
    fontSize: "2.8rem",
    marginBottom: "1rem",
  },
  titulo: {
    fontSize: "1rem",
    fontWeight: 800,
    color: "var(--verde-oscuro)",
    marginBottom: ".5rem",
  },
  desc: {
    fontSize: ".88rem",
    color: "#555",
    lineHeight: 1.55,
  },
};
