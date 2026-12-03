// Videos del proceso (inicio): cada uno se carga y se reproduce solo cuando llega a la pantalla; sin sonido hasta que el visitante lo active.
// Solo uno puede tener sonido a la vez.
(function () {
  var videos = Array.prototype.slice.call(document.querySelectorAll(".proceso-video"));
  if (!videos.length) return;
  var reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function texto(clave, defecto) { return (window.idioma && window.idioma.texto(clave)) || defecto; }
  function boton(v) { return v.parentElement.querySelector(".proceso-sonido"); }
  function etiqueta(v) {
    var b = boton(v); if (!b) return;
    var activo = !v.muted;
    b.setAttribute("aria-pressed", activo ? "true" : "false");
    b.setAttribute("data-i18n-aria", activo ? "home.video.silencio" : "home.video.sonido");
    b.setAttribute("aria-label", activo ? texto("home.video.silencio", "Silenciar") : texto("home.video.sonido", "Activar sonido"));
  }
  function cargar(v) { if (!v.getAttribute("src")) { v.src = v.getAttribute("data-src"); v.preload = "auto"; } }
  function reproducir(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }

  videos.forEach(function (v) {
    var b = boton(v);
    if (b) b.addEventListener("click", function () {
      var activar = v.muted;
      videos.forEach(function (o) { if (o !== v && !o.muted) { o.muted = true; etiqueta(o); } });
      v.muted = !activar;
      if (activar) { cargar(v); if (v.paused) reproducir(v); }
      etiqueta(v);
    });
    // con "reducir movimiento" no arrancan solos: se muestra la portada y los controles del navegador
    if (reducido) {
      v.setAttribute("controls", ""); v.removeAttribute("loop"); if (b) b.hidden = true;
      v.addEventListener("play", function () { cargar(v); }, { once: true });
    }
  });
  if (reducido) return;

  if (!("IntersectionObserver" in window)) { videos.forEach(function (v) { cargar(v); reproducir(v); }); return; }
  var ver = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { cargar(v); reproducir(v); }
      else if (v.getAttribute("src")) v.pause();
    });
  }, { threshold: 0.4 });
  videos.forEach(function (v) { ver.observe(v); });

  document.addEventListener("visibilitychange", function () { if (document.hidden) videos.forEach(function (v) { v.pause(); }); });
})();
