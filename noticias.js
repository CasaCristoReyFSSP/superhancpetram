/*
  SUPER HANC PETRAM — Noticias
  ----------------------------
  Para publicar una noticia, copia un bloque { ... } y cambia sus datos.
  El sitio las ordena solas de la más reciente a la más antigua.

  id:        identificador corto, sin espacios ni acentos (ej. "retiro-adviento-2026")
  fecha:     "AAAA-MM-DD"
  categoria: "Noticias" | "Avisos" | "Formación" | "Biblioteca" (u otra breve)
  resumen:   una o dos líneas para la portada
  cuerpo:    lista de párrafos; cada párrafo entre comillas y separado por comas
  enlace:    (opcional) { texto: "…", url: "…" } para un botón al final
  ejemplo:   true mientras sea una noticia de muestra (bórralo al publicar)

  Recuerda (Manual de Identidad): verificar nombres, horarios y cifras antes de
  publicar; el director de Difusión aprueba toda pieza antes de publicarla.
*/

window.SHP_NOTICIAS = [
  {
    id: "nueva-guia-misa-tradicional",
    titulo: "Nueva guía: cómo asistir a la Santa Misa Tradicional",
    fecha: "2026-11-28",
    categoria: "Biblioteca",
    resumen: "Publicamos una guía paso a paso para quienes se acercan por primera vez a la Misa según el Misal de 1962, y para quienes quieren vivirla mejor.",
    cuerpo: [
      "Super Hanc Petram incorpora a su biblioteca una guía completa sobre la Santa Misa Tradicional. Recorre cada parte de la Misa, con las palabras latinas principales, su significado y la postura de los fieles en cada momento.",
      "La guía también explica las distintas formas de la Misa (rezada, cantada y solemne), cómo prepararse para comulgar, el sentido de los colores litúrgicos y un breve glosario de términos.",
      "Está pensada tanto para quienes asisten por primera vez como para los fieles que desean comprender con mayor profundidad lo que sucede en el altar."
    ],
    enlace: { texto: "Leer la guía", url: "guia-misa.html" },
    ejemplo: true
  },
  {
    id: "nace-super-hanc-petram",
    titulo: "Nace Super Hanc Petram, biblioteca de formación",
    fecha: "2026-11-27",
    categoria: "Noticias",
    resumen: "El Departamento de Difusión de la FSSP en Guadalajara presenta una plataforma de formación espiritual, intelectual, litúrgica y de oración.",
    cuerpo: [
      "Super Hanc Petram es una nueva plataforma de formación en la vida espiritual, intelectual, la liturgia y la oración; todo bajo la perspectiva de la Sagrada Tradición de la Iglesia Romana.",
      "Su nombre viene de las palabras de Nuestro Señor a San Pedro: «Tú eres Pedro, y sobre esta piedra edificaré mi Iglesia» (Mt 16, 18).",
      "En la biblioteca se irán añadiendo libros, guías, artículos, videos y audios, organizados en cuatro áreas para que cada persona encuentre por dónde empezar."
    ],
    enlace: { texto: "Explorar la biblioteca", url: "index.html#biblioteca" },
    ejemplo: true
  }
];
