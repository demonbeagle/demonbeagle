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

  // Las fotos aparecen con un fundido suave cuando terminan de cargar
  document.querySelectorAll(".pieza .foto img").forEach(function (img) {
    function listo() { img.classList.add("cargada"); }
    if (img.complete) listo(); else { img.addEventListener("load", listo); img.addEventListener("error", listo); }
  });

  // Piezas legendarias: toda pieza DISPONIBLE con precio mayor a este monto (en pesos) recibe la animación
  var LEGENDARIA_DESDE = 10000;
  document.querySelectorAll(".pieza").forEach(function (pieza) {
    var etiqueta = pieza.querySelector("[data-precio]");
    var pesos = etiqueta ? Number(etiqueta.getAttribute("data-precio")) : 0;
    if (!(pesos > LEGENDARIA_DESDE) || pieza.classList.contains("vendida")) return;   // las vendidas no llevan el fondo dorado
    pieza.classList.add("legendaria");
    var foto = pieza.querySelector(".foto");
    if (!foto) return;
    var chispas = document.createElement("div");
    chispas.className = "chispas";
    chispas.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 8; i++) {
      var s = document.createElement("span");
      s.style.setProperty("--x", (4 + Math.random() * 92).toFixed(1) + "%");
      s.style.setProperty("--d", (4.2 + Math.random() * 3.8).toFixed(2) + "s");
      s.style.setProperty("--r", (-(Math.random() * 7)).toFixed(2) + "s");
      s.style.setProperty("--t", (0.14 + Math.random() * 0.22).toFixed(2) + "rem");
      s.style.setProperty("--v", ((Math.random() - 0.5) * 3.2).toFixed(2) + "rem");
      chispas.appendChild(s);
    }
    foto.appendChild(chispas);
  });
})();
