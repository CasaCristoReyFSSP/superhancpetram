/*
  SUPER HANC PETRAM — Configuración del Oficio Divino
  ---------------------------------------------------
  horario: a partir de qué hora (de Guadalajara) se reza cada Hora.
           Es lo que usa el código QR («Rezar ahora») para abrir la Hora en curso.
           Ajústalo al horario de la capilla.
  principal: true = botón grande (Laudes, Vísperas y Completas).
  pendientes: días de nuestro calendario cuyo texto propio aún falta.
*/
window.SHP_OFICIO = {
  carpeta: "oficio/",
  zonaHoraria: "America/Mexico_City",
  horas: [
    { id: "maitines",  nombre: "Maitines",  latin: "Ad Matutinum",    desde: "00:00", principal: false },
    { id: "laudes",    nombre: "Laudes",    latin: "Ad Laudes",       desde: "05:30", principal: true  },
    { id: "prima",     nombre: "Prima",     latin: "Ad Primam",       desde: "08:00", principal: false },
    { id: "tercia",    nombre: "Tercia",    latin: "Ad Tertiam",      desde: "09:00", principal: false },
    { id: "sexta",     nombre: "Sexta",     latin: "Ad Sextam",       desde: "11:30", principal: false },
    { id: "nona",      nombre: "Nona",      latin: "Ad Nonam",        desde: "14:00", principal: false },
    { id: "visperas",  nombre: "Vísperas",  latin: "Ad Vesperas",     desde: "16:30", principal: true  },
    { id: "completas", nombre: "Completas", latin: "Ad Completorium", desde: "19:30", principal: true  }
  ],
  pendientes: {
    "01-24": "conmemoración de Nuestra Señora de la Paz",
    "02-05": "San Felipe de Jesús, Protomártir mexicano (III clase)",
    "02-25": "conmemoración del Beato Sebastián de Aparicio",
    "03-02": "conmemoración del Beato Bartolomé Gutiérrez",
    "05-24": "conmemoración de Santa María Auxilio de los Cristianos",
    "07-04": "conmemoración de Nuestra Señora, Refugio de los Pecadores",
    "08-17": "Beato Bartolomé Díaz Laurel, Mártir (III clase)",
    "10-12": "Nuestra Señora del Pilar / Nuestra Señora de Zapopan (I clase)",
    "12-18": "conmemoración de la Expectación del Parto de la B.V.M."
  }
};

/* Fecha y Hora en curso en Guadalajara */
window.SHP_iso = function (d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};
window.SHP_oficioAhora = function () {
  var C = window.SHP_OFICIO, fecha, hhmm;
  try {
    var p = new Intl.DateTimeFormat("en-CA", { timeZone: C.zonaHoraria, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    var g = {}; p.forEach(function (x) { g[x.type] = x.value; });
    fecha = g.year + "-" + g.month + "-" + g.day; hhmm = g.hour + ":" + g.minute;
  } catch (e) {
    var n = new Date(); fecha = window.SHP_iso(n); hhmm = String(n.getHours()).padStart(2, "0") + ":" + String(n.getMinutes()).padStart(2, "0");
  }
  var hora = C.horas[0].id;
  C.horas.forEach(function (h) { if (hhmm >= h.desde) hora = h.id; });
  return { fecha: fecha, hora: hora };
};
