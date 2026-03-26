// ============================================================
//  components/Navbar.jsx
// ============================================================
import { useState } from "react";
import { SITE_CONFIG, NAV_LINKS } from "../config";
import logoImg from "../assets/Logo-2.png"

// Si usas imagen local para el logo, impórtala así:
// import logoImg from "../assets/mi-logo.png";

const styles = {
  nav: {
    background: "var(--verde-oscuro)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 2.5rem",
    height: "70px",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 2px 12px rgba(0,0,0,.35)",
  },
  logoWrapper: {
    display: "flex",
    alignItems: "center",
    gap: ".65rem",
    textDecoration: "none",
  },
  logoImg: {
    width: "44px",
    height: "44px",
    borderRadius: "8px",
    objectFit: "contain",
  },
  logoTexto: {
    display: "flex",
    flexDirection: "column",
    lineHeight: 1.1,
  },
  linea1: {
    fontFamily: "var(--font-titulo)",
    fontStyle: "italic",
    fontSize: "1.1rem",
    color: "#fff",
  },
  linea1Span: { color: "#f5c842" },
  linea2: {
    fontFamily: "var(--font-titulo)",
    fontStyle: "italic",
    fontSize: "1.1rem",
    color: "#f5c842",
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "2rem",
    listStyle: "none",
  },
};

export default function Navbar() {
  const [activo, setActivo] = useState("Inicio");
  const [dropdownAbierto, setDropdownAbierto] = useState(false);
  const { nombreLinea1, nombreLinea2, logoImagen } = SITE_CONFIG;

  return (
    <nav style={styles.nav}>
      {/* ── Logo ── */}
      <a href="#inicio" style={styles.logoWrapper}>
        {logoImagen ? (
          // Si configuraste logoImagen en config.js, se muestra aquí
          <img
            src={require(`../assets/${logoImagen}`)}
            alt={`${nombreLinea1} ${nombreLinea2}`}
            style={styles.logoImg}
          />
        ) : (
          // Si no hay imagen, se muestra el nombre en texto
          <div style={styles.logoTexto}>
            <span style={styles.linea1}>
              {nombreLinea1} <span style={styles.linea1Span}>🌿</span>
            </span>
            <span style={styles.linea2}>{nombreLinea2}</span>
          </div>
        )}
      </a>

      {/* ── Links de navegación ── */}
      <ul style={styles.navLinks}>
        {NAV_LINKS.map((link) =>
          link.submenu ? (
            // Link con submenú desplegable
            <li
              key={link.label}
              style={{ position: "relative" }}
              onMouseEnter={() => setDropdownAbierto(true)}
              onMouseLeave={() => setDropdownAbierto(false)}
            >
              <NavLink
                href={link.href}
                activo={activo === link.label}
                onClick={() => setActivo(link.label)}
              >
                {link.label} ▾
              </NavLink>
              {dropdownAbierto && (
                <div style={dropdownStyle}>
                  {link.submenu.map((sub) => (
                    <a key={sub.label} href={sub.href} style={dropdownItemStyle}>
                      {sub.label}
                    </a>
                  ))}
                </div>
              )}
            </li>
          ) : (
            <li key={link.label}>
              <NavLink
                href={link.href}
                activo={activo === link.label}
                onClick={() => setActivo(link.label)}
              >
                {link.label}
              </NavLink>
            </li>
          )
        )}
      </ul>
    </nav>
  );
}

// ── Subcomponente NavLink ──
function NavLink({ href, activo, onClick, children }) {
  return (
    <a
      href={href}
      onClick={onClick}
      style={{
        color: activo ? "#fff" : "#ccc",
        textDecoration: "none",
        fontWeight: 700,
        fontSize: ".93rem",
        borderBottom: activo ? "2px solid var(--naranja)" : "2px solid transparent",
        paddingBottom: "3px",
        transition: "color .2s",
        cursor: "pointer",
      }}
    >
      {children}
    </a>
  );
}

const dropdownStyle = {
  position: "absolute",
  top: "calc(100% + 10px)",
  right: 0,
  background: "var(--verde-oscuro)",
  borderRadius: "8px",
  minWidth: "160px",
  boxShadow: "0 8px 24px rgba(0,0,0,.3)",
  overflow: "hidden",
};

const dropdownItemStyle = {
  display: "block",
  padding: ".65rem 1.2rem",
  color: "#ccc",
  textDecoration: "none",
  fontSize: ".9rem",
  borderBottom: "1px solid rgba(255,255,255,.08)",
};
