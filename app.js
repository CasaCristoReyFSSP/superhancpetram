(function () {
  var AREAS = {
    espiritual:  { nombre: "Vida espiritual",  num: "I",   texto: "Vida interior, virtudes y los grandes maestros de la ascética católica." },
    intelectual: { nombre: "Vida intelectual", num: "II",  texto: "Doctrina, filosofía y teología para conocer y defender la fe." },
    liturgia:    { nombre: "Liturgia",         num: "III", texto: "La Santa Misa, el año litúrgico y los ritos de la Iglesia Romana." },
    oracion:     { nombre: "Oración",          num: "IV",  texto: "Devociones, el Oficio Divino y la oración personal y en familia." }
  };
  var FORMATOS = { articulo: "Artículo", video: "Video", audio: "Audio", libro: "Libro", guia: "Guía" };
  var DIAS_NUEVO = 30;

  var recursos = (window.SHP_RECURSOS || []).slice().sort(function (a, b) {
    return (b.fecha || "").localeCompare(a.fecha || "");
  });
  var estado = { area: "todas", formato: "todos", texto: "" };

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function sinAcentos(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function esNuevo(r) {
    if (!r.fecha) return false;
    var d = new Date(r.fecha + "T12:00:00");
    return (Date.now() - d.getTime()) / 864e5 <= DIAS_NUEVO;
  }
  function esExterno(url) { return /^https?:\/\//.test(url || ""); }

  function tarjeta(r, clase) {
    var area = AREAS[r.area] ? AREAS[r.area].nombre : r.area;
    var formato = FORMATOS[r.formato] || r.formato;
    var enlace = r.enlace || "#";
    var attrs = esExterno(enlace) ? ' target="_blank" rel="noopener"' : "";
    return '<article class="' + clase + '">' +
      '<div class="meta">' +
        '<span class="insignia area-i">' + esc(area) + '</span>' +
        '<span class="insignia punto">·</span>' +
        '<span class="insignia formato">' + esc(formato) + '</span>' +
        (esNuevo(r) ? '<span class="insignia nuevo">Nuevo</span>' : "") +
        (r.ejemplo ? '<span class="insignia ejemplo">Ejemplo</span>' : "") +
      '</div>' +
      '<h3>' + esc(r.titulo) + '</h3>' +
      (r.autor ? '<p class="autor">' + esc(r.autor) + '</p>' : "") +
      '<p class="desc">' + esc(r.descripcion) + '</p>' +
      '<a class="abrir" href="' + esc(enlace) + '"' + attrs + '>Abrir recurso →</a>' +
    '</article>';
  }

  function pintarAreas() {
    $("areasLista").innerHTML = Object.keys(AREAS).map(function (k) {
      var a = AREAS[k];
      var n = recursos.filter(function (r) { return r.area === k; }).length;
      return '<button class="area" data-area="' + k + '">' +
        '<div class="num">' + a.num + '</div>' +
        '<h3>' + a.nombre + '</h3>' +
        '<p>' + a.texto + '</p>' +
        '<span class="cuenta">' + n + (n === 1 ? " recurso" : " recursos") + '</span>' +
      '</button>';
    }).join("");
    Array.prototype.forEach.call(document.querySelectorAll(".area"), function (b) {
      b.addEventListener("click", function () {
        estado.area = b.getAttribute("data-area");
        pintarFiltros(); pintarBiblioteca();
        $("biblioteca").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function pintarDestacados() {
    var d = recursos.filter(function (r) { return r.destacado; }).slice(0, 3);
    if (!d.length) { $("recomendados").style.display = "none"; return; }
    $("destacados").innerHTML = d.map(function (r) { return tarjeta(r, "destacado"); }).join("");
  }

  function chips(contenedor, opciones, clave) {
    $(contenedor).innerHTML = opciones.map(function (o) {
      return '<button class="chip" data-v="' + o[0] + '" aria-pressed="' + (estado[clave] === o[0]) + '">' + o[1] + '</button>';
    }).join("");
    Array.prototype.forEach.call($(contenedor).querySelectorAll(".chip"), function (c) {
      c.addEventListener("click", function () {
        estado[clave] = c.getAttribute("data-v");
        pintarFiltros(); pintarBiblioteca();
      });
    });
  }

  function pintarFiltros() {
    chips("filtroArea", [["todas", "Todas"]].concat(Object.keys(AREAS).map(function (k) { return [k, AREAS[k].nombre]; })), "area");
    var usados = Object.keys(FORMATOS).filter(function (f) { return recursos.some(function (r) { return r.formato === f; }); });
    chips("filtroFormato", [["todos", "Todos"]].concat(usados.map(function (k) { return [k, FORMATOS[k]]; })), "formato");
  }

  function pintarBiblioteca() {
    var q = sinAcentos(estado.texto.trim());
    var lista = recursos.filter(function (r) {
      if (estado.area !== "todas" && r.area !== estado.area) return false;
      if (estado.formato !== "todos" && r.formato !== estado.formato) return false;
      if (q) {
        var campo = sinAcentos([r.titulo, r.autor, r.descripcion, (AREAS[r.area] || {}).nombre, FORMATOS[r.formato]].join(" "));
        return q.split(/\s+/).every(function (p) { return campo.indexOf(p) !== -1; });
      }
      return true;
    });
    var info = lista.length + (lista.length === 1 ? " recurso" : " recursos");
    if (estado.texto.trim()) info += " para «" + estado.texto.trim() + "»";
    $("resultadoInfo").textContent = info;
    $("rejilla").innerHTML = lista.length
      ? lista.map(function (r) { return tarjeta(r, "tarjeta"); }).join("")
      : '<div class="vacio">No encontramos recursos con esos criterios. Prueba con otra palabra o quita algún filtro.</div>';
  }

  $("formBusqueda").addEventListener("submit", function (e) {
    e.preventDefault();
    estado.texto = $("busqueda").value;
    pintarBiblioteca();
    $("biblioteca").scrollIntoView({ behavior: "smooth" });
  });
  $("busqueda").addEventListener("input", function () {
    estado.texto = $("busqueda").value;
    pintarBiblioteca();
  });

  function pintarNoticias() {
    var cont = $("ultimasNoticias");
    if (!cont) return;
    var ns = (window.SHP_NOTICIAS || []).slice().sort(function (a, b) { return (b.fecha || "").localeCompare(a.fecha || ""); }).slice(0, 3);
    if (!ns.length) { $("noticias").style.display = "none"; return; }
    cont.innerHTML = ns.map(function (n) { return window.SHP_tarjetaNoticia(n); }).join("");
  }

  pintarAreas(); pintarDestacados(); pintarFiltros(); pintarBiblioteca(); pintarNoticias();
})();
