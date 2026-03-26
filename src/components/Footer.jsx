// ============================================================
//  components/Footer.jsx
// ============================================================
import { SITE_CONFIG } from "../config";

export default function Footer() {
  const { nombreLinea1, nombreLinea2, footerTexto, footerAnio } = SITE_CONFIG;

  return (
    <footer style={styles.footer}>
      <p style={styles.nombre}>
        {nombreLinea1} {nombreLinea2} — {footerTexto}
      </p>
      <p style={styles.copy}>© {footerAnio} SF Integral — Todos los derechos reservados</p>
    </footer>
  );
}

const styles = {
  footer: {
    background: "var(--verde-oscuro)",
    color: "rgba(255,255,255,0.7)",
    textAlign: "center",
    padding: "2.2rem 1rem",
    fontSize: ".85rem",
  },
  nombre: {
    color: "#fff",
    fontWeight: 700,
    marginBottom: ".4rem",
  },
  copy: {
    opacity: .65,
    fontSize: ".8rem",
  },
};
