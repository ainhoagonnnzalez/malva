// data/equipo.js
// Instructoras inventadas. Los nombres coinciden con los del seed del backend.
// foto: ruta dentro de public/ (copias reducidas a 1200 px en public/images/equipo)
// enfoque: qué parte de la foto se queda cuando se recorta (background-position)
const EQUIPO = [
  {
    nombre: "Laia Serra",
    rol: "Fundadora · Reformer y Mat",
    foto: "/images/equipo/laia-serra.jpg",
    enfoque: "65% 40%",
    bio: "Fisioterapeuta de formación. Empezó con pilates para recuperarse de una lesión de rodilla y abrió Malva en 2021.",
  },
  {
    nombre: "Marta Ruiz",
    rol: "Mat y Prenatal",
    foto: "/images/equipo/marta-ruiz.jpg",
    enfoque: "center 30%",
    bio: "Especializada en pilates para el embarazo y el posparto. Sus clases de Mat son las favoritas de quien empieza.",
  },
  {
    nombre: "Noa Ferrer",
    rol: "Barre y Reformer",
    foto: "/images/equipo/noa-ferrer.jpg",
    enfoque: "center 25%",
    bio: "Bailarina durante diez años. Lleva el ritmo y la técnica del ballet a las clases de Barre.",
  },
];

export default EQUIPO;
