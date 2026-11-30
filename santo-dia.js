/* Utilidades compartidas del «Santo del día» (portada y santo.html) */
(function () {
  var MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  window.SHP_hoyOrdo = function () {
    var O = window.SHP_ORDO || [], h;
    try {
      var p = {}; new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mexico_City", year: "numeric", month: "2-digit", day: "2-digit" })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      h = p.year + "-" + p.month + "-" + p.day;
    } catch (e) { h = new Date().toISOString().slice(0, 10); }
    if (O.some(function (d) { return d.fecha === h; })) return h;
    return h < O[0].fecha ? O[0].fecha : O[O.length - 1].fecha;
  };
  window.SHP_vistaSanto = function (d) {
    var f = new Date(d.fecha + "T12:00:00");
    var t = d.opciones.length ? d.opciones.map(function (o) { return o.titulo.split(",")[0]; }).join(" / ") : d.titulo;
    return { titulo: t.replace(/\*/g, ""), fechaLarga: d.dia + " " + f.getDate() + " de " + MESES[f.getMonth()] + " de " + f.getFullYear() };
  };
  window.SHP_imagenSanto = function (s) {
    if (s && s.imagen) return '<img src="' + window.SHP_esc(s.imagen) + '" alt="" loading="lazy">' + (s.credito ? '<figcaption>' + window.SHP_esc(s.credito) + '</figcaption>' : "");
    return '<div class="santo-sin-img"><img src="assets/shp-sello.png" alt=""></div>';
  };
})();
