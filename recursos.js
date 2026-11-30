/*
  SUPER HANC PETRAM — Catálogo de recursos
  ----------------------------------------
  Para añadir un recurso, copia un bloque { ... } y cambia sus datos.
  El más reciente puede ir al principio; el sitio los ordena por fecha.

  area:    "espiritual" | "intelectual" | "liturgia" | "oracion"
  formato: "articulo" | "video" | "audio" | "libro" | "guia"
  fecha:   "AAAA-MM-DD"  (fecha de publicación en el sitio)
  enlace:  URL del recurso (YouTube, PDF, artículo, etc.)
  destacado: true para mostrarlo en "Recomendados"
  ejemplo:   true mientras sea un recurso de muestra (bórralo al publicar)
*/

window.SHP_RECURSOS = [
  {
    id: "imitacion-de-cristo",
    titulo: "La imitación de Cristo",
    autor: "Tomás de Kempis",
    area: "espiritual",
    formato: "libro",
    descripcion: "Clásico de la vida interior: desprendimiento, humildad y amistad con Cristo, en cuatro libros breves para leer poco a poco.",
    enlace: "#",
    fecha: "2026-11-28",
    destacado: true,
    ejemplo: true
  },
  {
    id: "introduccion-vida-devota",
    titulo: "Introducción a la vida devota",
    autor: "San Francisco de Sales",
    area: "espiritual",
    formato: "libro",
    descripcion: "Guía para buscar la santidad en medio del mundo, escrita para laicos con familia, trabajo y obligaciones.",
    enlace: "#",
    fecha: "2026-11-27",
    destacado: false,
    ejemplo: true
  },
  {
    id: "catecismo-romano",
    titulo: "Catecismo Romano (del Concilio de Trento)",
    autor: "Concilio de Trento",
    area: "intelectual",
    formato: "libro",
    descripcion: "Exposición de la fe para párrocos y fieles: el Credo, los sacramentos, los mandamientos y la oración.",
    enlace: "#",
    fecha: "2026-11-26",
    destacado: true,
    ejemplo: true
  },
  {
    id: "guia-misa-tradicional",
    titulo: "Guía de la Santa Misa Tradicional",
    autor: "Equipo de Super Hanc Petram",
    area: "liturgia",
    formato: "guia",
    descripcion: "Recorrido paso a paso por la Misa según el Misal de 1962: sus partes, las posturas, la Sagrada Comunión, los colores litúrgicos y un glosario.",
    enlace: "guia-misa.html",
    fecha: "2026-11-28",
    destacado: true
  },
  {
    id: "ano-liturgico",
    titulo: "El año litúrgico y sus colores",
    autor: "Equipo de Super Hanc Petram",
    area: "liturgia",
    formato: "video",
    descripcion: "Adviento, Navidad, Septuagésima, Cuaresma, Pascua y el tiempo después de Pentecostés: qué celebra la Iglesia en cada uno.",
    enlace: "#",
    fecha: "2026-11-24",
    destacado: false,
    ejemplo: true
  },
  {
    id: "santo-rosario",
    titulo: "Cómo rezar el Santo Rosario",
    autor: "Equipo de Super Hanc Petram",
    area: "oracion",
    formato: "guia",
    descripcion: "Los misterios, las oraciones en latín y en español, y consejos prácticos para meditar mientras se reza.",
    enlace: "#",
    fecha: "2026-11-23",
    destacado: false,
    ejemplo: true
  },
  {
    id: "oficio-divino",
    titulo: "Introducción al Oficio Divino",
    autor: "Equipo de Super Hanc Petram",
    area: "oracion",
    formato: "audio",
    descripcion: "Qué es la Liturgia de las Horas en el rito romano tradicional y cómo empezar a rezar Prima y Completas.",
    enlace: "#",
    fecha: "2026-11-22",
    destacado: false,
    ejemplo: true
  },
  {
    id: "suma-teologica",
    titulo: "Suma Teológica: cómo empezar a leerla",
    autor: "Equipo de Super Hanc Petram",
    area: "intelectual",
    formato: "articulo",
    descripcion: "Una guía para acercarse a Santo Tomás de Aquino: estructura de la obra, cómo leer un artículo y por dónde comenzar.",
    enlace: "#",
    fecha: "2026-11-21",
    destacado: false,
    ejemplo: true
  }
];
