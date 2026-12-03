// Video del proceso (inicio): se carga y se reproduce solo cuando llega a la pantalla; sin sonido hasta que el visitante lo active.
(function () {
  var video = document.getElementById("proceso-video");
  var boton = document.getElementById("proceso-sonido");
  if (!video) return;
  var reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function texto(clave, defecto) { return (window.idioma && window.idioma.texto(clave)) || defecto; }
  function etiqueta() {
    var activo = !video.muted;
    boton.setAttribute("aria-pressed", activo ? "true" : "false");
    boton.setAttribute("data-i18n-aria", activo ? "home.video.silencio" : "home.video.sonido");
    boton.setAttribute("aria-label", activo ? texto("home.video.silencio", "Silenciar") : texto("home.video.sonido", "Activar sonido"));
  }
  if (boton) boton.addEventListener("click", function () {
    video.muted = !video.muted;
    if (!video.muted && video.paused) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
    etiqueta();
  });

  var cargado = false;
  function cargar() { if (!cargado) { cargado = true; video.src = video.getAttribute("data-src"); video.preload = "auto"; } }

  // con "reducir movimiento" no arranca solo: se muestra la portada y los controles del navegador
  if (reducido) { video.setAttribute("controls", ""); video.removeAttribute("loop"); if (boton) boton.hidden = true; video.setAttribute("preload", "none"); video.addEventListener("play", cargar, { once: true }); video.addEventListener("click", cargar, { once: true }); return; }

  if (!("IntersectionObserver" in window)) { cargar(); return; }
  new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) { cargar(); var p = video.play(); if (p && p.catch) p.catch(function () {}); }
      else if (cargado) video.pause();
    });
  }, { threshold: 0.35 }).observe(video);

  document.addEventListener("visibilitychange", function () { if (document.hidden) video.pause(); });
})();
