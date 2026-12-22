// data/precios.js
// Tarifas inventadas para el portfolio.
export const PLANES = [
  {
    nombre: "4 clases al mes",
    precio: 85,
    detalle: "Una clase a la semana",
    incluye: ["Reformer, Mat o Barre", "Reserva con 7 días de antelación", "Caducan a los 30 días"],
  },
  {
    nombre: "8 clases al mes",
    precio: 150,
    detalle: "Dos clases a la semana",
    incluye: ["Reformer, Mat o Barre", "Reserva con 14 días de antelación", "1 clase invitada al mes"],
    destacado: true,
  },
  {
    nombre: "Ilimitado",
    precio: 210,
    detalle: "Todas las clases que quieras",
    incluye: ["Reformer, Mat o Barre", "Reserva con 14 días de antelación", "Toalla y agua incluidas"],
  },
];

export const SUELTAS = [
  { nombre: "Primera clase de Reformer", precio: 15 },
  { nombre: "Clase suelta de Reformer", precio: 28 },
  { nombre: "Clase suelta de Mat o Barre", precio: 18 },
  { nombre: "Bono 10 clases de Reformer (6 meses)", precio: 240 },
  { nombre: "Clase privada (1 persona)", precio: 60 },
];
