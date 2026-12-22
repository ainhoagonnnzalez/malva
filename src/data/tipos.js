// data/tipos.js
// Información fija de cada disciplina. El slug es lo que va en la URL: /clases/reformer
const TIPOS = [
  {
    slug: "reformer",
    nombre: "Reformer",
    nivel: "Todos los niveles",
    foto: "/images/horizontal2.jpg",
    duracion: "50 min",
    plazas: "8 plazas",
    material: "Máquina reformer",
    resumen:
      "La máquina con muelles que ayuda o resiste según el ejercicio. Es la clase más completa para fuerza y postura.",
    descripcion: [
      "El reformer es una camilla con un carro que se desliza sobre raíles y unos muelles que cambian la resistencia. Los muelles te ayudan cuando un ejercicio es difícil y te frenan cuando necesitas más trabajo, así que se adapta a cualquier nivel.",
      "Trabajamos en grupos de ocho como máximo para que la instructora pueda ajustar la máquina y corregir tu postura en cada serie.",
    ],
    paraQuien: [
      "Si buscas fuerza sin impacto en las articulaciones",
      "Si tienes molestias de espalda (cuéntanoslo antes de la clase)",
      "Si ya haces Mat y quieres dar el siguiente paso",
    ],
    trabajas: ["Abdomen profundo", "Postura y espalda", "Piernas y glúteos", "Movilidad de cadera"],
  },
  {
    slug: "mat",
    nombre: "Mat",
    nivel: "Inicial",
    foto: "/images/horizontal1.jpg",
    duracion: "50 min",
    plazas: "12 plazas",
    material: "Esterilla y accesorios",
    resumen:
      "El método original, en esterilla y con tu propio peso. Ideal para empezar o para trabajar la movilidad.",
    descripcion: [
      "Mat es el pilates tal y como lo creó Joseph Pilates: en el suelo, sobre una esterilla y con tu propio peso. Añadimos aros, pelotas y bandas elásticas para variar los ejercicios.",
      "Es la mejor forma de aprender el método: la respiración, cómo activar el centro y cómo mover la columna con control.",
    ],
    paraQuien: [
      "Si nunca has hecho pilates",
      "Si quieres ganar flexibilidad y movilidad",
      "Si vienes de otro deporte y buscas compensar",
    ],
    trabajas: ["Respiración", "Abdomen profundo", "Flexibilidad", "Control de la columna"],
  },
  {
    slug: "barre",
    nombre: "Barre",
    nivel: "Intermedio",
    foto: "/images/vertical1.jpg",
    duracion: "45 min",
    plazas: "10 plazas",
    material: "Barra de ballet",
    resumen:
      "Pilates con barra de ballet. Series cortas e intensas que trabajan piernas, glúteos y brazos.",
    descripcion: [
      "Barre mezcla ejercicios de pilates con posiciones de ballet. Usamos la barra como apoyo y hacemos series cortas de movimientos pequeños, con muchas repeticiones.",
      "Es la clase más dinámica del estudio, con música y un ritmo más alto. No hace falta haber bailado nunca.",
    ],
    paraQuien: [
      "Si ya tienes algo de base y quieres más intensidad",
      "Si buscas tonificar piernas y glúteos",
      "Si te aburren las clases lentas",
    ],
    trabajas: ["Piernas y glúteos", "Brazos", "Equilibrio", "Resistencia"],
  },
];

export default TIPOS;
