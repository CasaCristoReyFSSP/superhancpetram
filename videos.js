/*
  SUPER HANC PETRAM — Videoteca
  -----------------------------
  1) TEMAS: las secciones de la videoteca. Puedes añadir, quitar o reordenar.
  2) VIDEOS: cada video lleva su enlace de YouTube y su tema.
     youtube: pega el enlace completo (https://www.youtube.com/watch?v=… o https://youtu.be/…)
     tema:    el "id" de uno de los TEMAS
     fuente:  "propio" para videos de nuestro canal; para otros, el nombre del canal
     ejemplo: true mientras sea un video de muestra (bórralo al publicar)
  3) CONFIG (opcional): para mostrar solos los últimos videos de nuestro canal,
     llena canalId y youtubeApiKey (clave de la API de YouTube Data v3,
     restringida al dominio del sitio). Si quedan vacíos, esa fila no aparece.
*/

window.SHP_VIDEOS_CONFIG = {
  canalPropio: {
    nombre: "Producciones San Pedro",
    url: ""            // ej. "https://www.youtube.com/@…"
  },
  canalId: "",         // ej. "UCxxxxxxxxxxxxxxxxxxxxxx"
  youtubeApiKey: "",
  cuantosRecientes: 8
};

window.SHP_TEMAS = [
  { id: "misa",       nombre: "La Santa Misa y la liturgia", texto: "El rito, sus partes, el año litúrgico y la música sacra." },
  { id: "espiritual", nombre: "Vida espiritual",             texto: "Vida interior, virtudes y los maestros de la espiritualidad católica." },
  { id: "doctrina",   nombre: "Doctrina y catecismo",        texto: "Lo que la Iglesia cree y enseña, explicado con claridad." },
  { id: "sermones",   nombre: "Sermones",                    texto: "Prédicas de los domingos y fiestas." },
  { id: "oracion",    nombre: "Oración y devociones",        texto: "El Rosario, el Oficio Divino y las devociones tradicionales." },
  { id: "historia",   nombre: "Historia de la Iglesia",      texto: "Santos, mártires y momentos decisivos de la Cristiandad." }
];

window.SHP_VIDEOS = [
  {
    youtube: "",
    titulo: "Las partes de la Misa Tradicional",
    tema: "misa",
    fuente: "propio",
    descripcion: "Ejemplo de cómo se verá un video de nuestro canal en la videoteca.",
    fecha: "2026-11-28",
    ejemplo: true
  },
  {
    youtube: "",
    titulo: "¿Qué es la oración mental?",
    tema: "espiritual",
    fuente: "propio",
    descripcion: "Ejemplo de video de nuestro canal sobre vida interior.",
    fecha: "2026-11-27",
    ejemplo: true
  },
  {
    youtube: "",
    titulo: "Video recomendado de otro canal",
    tema: "doctrina",
    fuente: "Nombre del canal",
    descripcion: "Ejemplo de un video de otro canal que el equipo recomienda.",
    fecha: "2026-11-26",
    ejemplo: true
  },
  {
    youtube: "",
    titulo: "Sermón del domingo",
    tema: "sermones",
    fuente: "propio",
    descripcion: "Ejemplo de sermón publicado en nuestro canal.",
    fecha: "2026-11-25",
    ejemplo: true
  }
];
