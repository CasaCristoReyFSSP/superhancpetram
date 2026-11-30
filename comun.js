/* Comportamiento compartido por todas las páginas: menú móvil y año del pie */
(function () {
  var btn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var abierto = nav.classList.toggle("abierto");
      btn.setAttribute("aria-expanded", abierto);
    });
    Array.prototype.forEach.call(nav.querySelectorAll("a"), function (a) {
      a.addEventListener("click", function () { nav.classList.remove("abierto"); btn.setAttribute("aria-expanded", false); });
    });
  }
  var anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();

  var MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  window.SHP_esc = esc;
  window.SHP_fecha = function (f) {
    var p = String(f || "").split("-");
    if (p.length !== 3) return f || "";
    return parseInt(p[2], 10) + " de " + MESES[parseInt(p[1], 10) - 1] + " de " + p[0];
  };
  window.SHP_tarjetaNoticia = function (n) {
    return '<article class="noticia-tarjeta">' +
      '<div class="meta">' +
        '<span class="insignia area-i">' + esc(n.categoria || "Noticias") + '</span>' +
        '<span class="insignia punto">·</span>' +
        '<span class="insignia formato">' + esc(window.SHP_fecha(n.fecha)) + '</span>' +
        (n.ejemplo ? '<span class="insignia ejemplo">Ejemplo</span>' : "") +
      '</div>' +
      '<h3><a href="noticias.html#' + esc(n.id) + '">' + esc(n.titulo) + '</a></h3>' +
      '<p class="desc">' + esc(n.resumen) + '</p>' +
      '<a class="abrir" href="noticias.html#' + esc(n.id) + '">Leer más →</a>' +
    '</article>';
  };
})();
