/*
  SUPER HANC PETRAM — Recursos litúrgicos
  ---------------------------------------
  1) SHP_FOLLETOS: folletos y materiales para descargar (PDF).
     categoria: "sacramentos" | "bendiciones" | "exequias" | "procesiones" | "devociones" | "parroquia"
     publico:   "sacerdotes" | "fieles" | "ambos"
     archivo:   ruta del PDF dentro de la carpeta del sitio, ej. "folletos/bautismo-ninos.pdf"
                (vacío = aparece como "Próximamente")
     rito:      (opcional) id de un rito bilingüe de SHP_RITOS para leerlo en línea

  2) SHP_RITUALE: avance de la edición bilingüe del Rituale Romanum, por sección.
     estado: "publicado" | "traduccion" | "revision" | "pendiente"

  3) SHP_RITOS: textos bilingües (latín / español) que se leen en rito.html#id
     Cada parte: { tipo: "rubrica" | "oracion" | "versiculo" | "titulo", la: "…", es: "…" }
     En los versículos usa "V." y "R." al inicio de cada línea; separa líneas con \n.
*/

window.SHP_FOLLETOS = [
  { id: "bendicion-tiza", titulo: "Bendición de la tiza en la Epifanía", categoria: "bendiciones", publico: "ambos",
    descripcion: "Texto bilingüe de la bendición de la tiza para marcar las puertas de las casas: 20 + C + M + B + 27.",
    archivo: "", rito: "bendicion-tiza", borrador: true },
  { id: "bautismo-ninos", titulo: "El Bautismo de niños", categoria: "sacramentos", publico: "ambos",
    descripcion: "Folleto para padres y padrinos: el rito del Bautismo según el Ritual Romano, con el latín y la traducción.",
    archivo: "" },
  { id: "matrimonio", titulo: "El Sacramento del Matrimonio", categoria: "sacramentos", publico: "ambos",
    descripcion: "Rito del Matrimonio y Misa nupcial, para los novios y sus invitados.",
    archivo: "" },
  { id: "confesion", titulo: "Cómo hacer una buena confesión", categoria: "sacramentos", publico: "fieles",
    descripcion: "Examen de conciencia, actos del penitente y oraciones antes y después de confesarse.",
    archivo: "" },
  { id: "enfermos", titulo: "Visita y Sacramentos a los enfermos", categoria: "sacramentos", publico: "sacerdotes",
    descripcion: "Comunión de enfermos, Viático, Extremaunción y recomendación del alma, en formato de bolsillo.",
    archivo: "" },
  { id: "exequias", titulo: "Rito de Exequias", categoria: "exequias", publico: "sacerdotes",
    descripcion: "Levantamiento del cadáver, absolución y sepultura según el Ritual Romano.",
    archivo: "" }
];

window.SHP_RITUALE = [
  { seccion: "Normas generales sobre los sacramentos", estado: "pendiente" },
  { seccion: "Bautismo", estado: "pendiente" },
  { seccion: "Penitencia", estado: "pendiente" },
  { seccion: "Sagrada Comunión y Viático", estado: "pendiente" },
  { seccion: "Extremaunción, visita y cuidado de los enfermos", estado: "pendiente" },
  { seccion: "Matrimonio", estado: "pendiente" },
  { seccion: "Exequias", estado: "pendiente" },
  { seccion: "Bendiciones", estado: "traduccion" },
  { seccion: "Procesiones", estado: "pendiente" },
  { seccion: "Exorcismos", estado: "pendiente" },
  { seccion: "Libros parroquiales", estado: "pendiente" }
];

window.SHP_RITOS = {
  "bendicion-tiza": {
    titulo_la: "Benedictio cretae in Epiphania Domini",
    titulo_es: "Bendición de la tiza en la Epifanía del Señor",
    seccion: "Bendiciones",
    fuente: "Rituale Romanum",
    borrador: true,
    partes: [
      { tipo: "rubrica",
        la: "",
        es: "Se bendice el día de la Epifanía. Con esta tiza los fieles escriben sobre la puerta de su casa las iniciales de los Santos Reyes y el año: 20 + C + M + B + 27." },
      { tipo: "versiculo",
        la: "V. Adiutorium nostrum in nomine Domini.\nR. Qui fecit caelum et terram.\nV. Dominus vobiscum.\nR. Et cum spiritu tuo.",
        es: "V. Nuestro auxilio es el nombre del Señor.\nR. Que hizo el cielo y la tierra.\nV. El Señor esté con vosotros.\nR. Y con tu espíritu." },
      { tipo: "oracion",
        la: "Oremus.\nBenedic, Domine Deus, creaturam istam cretae: ut sit salutaris humano generi; et praesta per invocationem nominis tui sanctissimi, ut, quicumque ex ea sumpserint, vel in ea domus suae portas scripserint nomina sanctorum tuorum Gasparis, Melchioris et Baltassar, per eorum intercessionem et merita, corporis sanitatem et animae tutelam percipiant. Per Christum Dominum nostrum.\nR. Amen.",
        es: "Oremos.\nBendice, Señor Dios, esta criatura de tiza, para que sea saludable al género humano; y concede, por la invocación de tu santísimo nombre, que todos los que la tomen o escriban con ella en las puertas de su casa los nombres de tus santos Gaspar, Melchor y Baltasar, obtengan, por su intercesión y méritos, la salud del cuerpo y la protección del alma. Por Cristo nuestro Señor.\nR. Amén." },
      { tipo: "rubrica",
        la: "Et aspergatur aqua benedicta.",
        es: "Y se rocía con agua bendita." }
    ]
  }
};
