/* import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
}) */

// ============================================================
//  config.js — CONFIGURACIÓN GENERAL DEL SITIO
//  Cambia aquí los textos, colores e imágenes principales
// ============================================================

export const SITE_CONFIG = {
  // ── Nombre del negocio (aparece en navbar y footer)
  nombreLinea1: "Frutería",
  nombreLinea2: "Santa Fe",

  // ── Logo
  // Opción A: usa una imagen. Pon el archivo en src/assets/ y escribe el nombre aquí.
  //           Ejemplo: logoImagen: "mi-logo.png"
  // Opción B: déjalo en null para mostrar el nombre de texto.
  logoImagen: null,

  // ── Colores principales (también están en styles/variables.css)
  colores: {
    verdeOscuro: "#1b5e37",
    verdeMedio:  "#2e7d4f",
    naranja:     "#e07020",
  },

  // ── Footer
  footerTexto: "Tu frutería de Confianza", //Después cambiarlo
  footerAnio:  "2026"
};

export const NAV_LINKS = [
  { label: "Inicio",            href: "#inicio" },
  { label: "Acerca de Nosotros", href: "#nosotros" },
  { label: "Contacto",          href: "#contacto" },
  {
    label: "SF Integral",
    href: "#sf-integral",
    // Si quieres submenú, agrega items aquí:
    submenu: [
      { label: "SF Frutería", href: "#opcion1" },
      { label: "SF Mecánica Rápida", href: "#opcion2" },
    ],
  },
];
