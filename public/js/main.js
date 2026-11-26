// Marca como activo el enlace del menú que corresponde a la página actual
(function () {
  var ruta = window.location.pathname.replace(/\/+$/, "") || "/";
  document.querySelectorAll(".menu ul a").forEach(function (enlace) {
    var destino = enlace.getAttribute("href").replace(/\/+$/, "") || "/";
    if (destino === ruta) {
      enlace.setAttribute("aria-current", "page");
    }
  });

  // Año actual en el pie de página
  var anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();
})();
