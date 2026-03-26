// ============================================================
//  data/productos.js — LISTA DE PRODUCTOS DESTACADOS
//
//  Para cambiar un producto:
//    1. Edita "nombre" y "precio"
//    2. Para la imagen: pon el archivo en src/assets/ y
//       escribe el nombre en "imagenLocal".
//       O usa una URL externa en "imagenUrl".
//
//  Para agregar más productos: copia uno de los objetos
//  y agrégalo al array con un id distinto.
// ============================================================

// Ejemplo con imagen local (recomendado para producción):
// import fresas   from "../assets/fresas.jpg";

export const PRODUCTOS_DESTACADOS = [
  {
    id: 1,
    nombre: "Fresas Frescas",
    precio: "₡ —",           // Cambia por el precio real
    // imagenLocal: fresas,   // Descomenta si usas imagen local
    imagenUrl: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500&q=80",
    alt: "Fresas Frescas",
  },
  {
    id: 2,
    nombre: "Piñas Dorada",
    precio: "₡ —",
    imagenUrl: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=500&q=80",
    alt: "Piñas Dulces",
  },
  {
    id: 3,
    nombre: "Cítricos Variados",
    precio: "₡ —",
    imagenUrl: "https://images.unsplash.com/photo-1547514701-42782101795e?w=500&q=80",
    alt: "Cítricos Variados",
  },
  {
    id: 4,
    nombre: "Verduras Frescas",
    precio: "₡ —",
    imagenUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&q=80",
    alt: "Verduras Frescas",
  },
];
