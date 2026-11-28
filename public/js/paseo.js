// Piezas disponibles del INICIO: pasean solas, en bucle, sin clic.
// Repite las piezas lo necesario para llenar el ancho y mueve el grupo con CSS.
(function () {
  var pista = document.getElementById("paseo-pista");
  if (!pista) return;
  var caja = pista.parentNode;
  var base = Array.prototype.slice.call(pista.children);
  var VELOCIDAD = 42;   // píxeles por segundo
  var sinMovimiento = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function armar() {
    Array.prototype.slice.call(pista.querySelectorAll("[data-clon]")).forEach(function (n) { n.remove(); });
    if (sinMovimiento) return;
    var ancho = caja.clientWidth, uno = pista.getBoundingClientRect().width;
    if (!ancho || !uno) return;
    var veces = Math.max(1, Math.ceil(ancho / uno));   // copias por grupo, para cubrir la pantalla
    for (var i = 1; i < veces * 2; i++) {
      base.forEach(function (b) {
        var c = b.cloneNode(true);
        c.setAttribute("data-clon", ""); c.setAttribute("aria-hidden", "true");
        var im = c.querySelector("img");
        if (im) { im.alt = ""; im.removeAttribute("data-i18n-alt"); }
        pista.appendChild(c);
      });
    }
    pista.style.setProperty("--dur", (uno * veces / VELOCIDAD).toFixed(1) + "s");
  }

  armar();
  var t;
  window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(armar, 200); });
  window.addEventListener("load", armar);
})();
