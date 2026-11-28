// Trabajos realizados (parte baja del CATÁLOGO): pared de stickers. Al tocar uno, la pieza "se avienta" al centro en grande.
(function () {
  var muro = document.getElementById("muro");
  var visor = document.getElementById("visor");
  var visorImg = document.getElementById("visor-img");
  var botonX = document.getElementById("visor-x");
  var galeria = document.getElementById("galeria") || document.body;   // lo que se desplaza en esta página
  if (!muro || !visor || !visorImg) return;

  var reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var stickers = Array.prototype.slice.call(muro.querySelectorAll(".sticker"));

  /* ---------- Entrada: cada sticker aparece con un "pop" al llegar a la pantalla ---------- */
  if (!reducido && "IntersectionObserver" in window) {
    stickers.forEach(function (s) { s.classList.add("oculto"); });
    var lote = 0, ultimo = 0;
    var io = new IntersectionObserver(function (entradas) {
      var ahora = Date.now();
      if (ahora - ultimo > 250) lote = 0;
      ultimo = ahora;
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        var s = e.target;
        io.unobserve(s);
        s.style.transitionDelay = (lote++ * 0.06) + "s";
        requestAnimationFrame(function () {
          s.classList.remove("oculto");
          setTimeout(function () { s.style.transitionDelay = ""; }, 900);
        });
      });
    }, { threshold: 0.12 });
    stickers.forEach(function (s) { io.observe(s); });
  }

  /* ---------- Visor ---------- */
  var animando = false, origen = null, volando = null;

  // Dónde queda la pieza en grande (centrada), según la proporción de la foto
  function destino(proporcion) {
    var vw = window.innerWidth, vh = window.innerHeight;
    var h = Math.min(vh * 0.8, (vw * 0.9) / proporcion), w = h * proporcion;
    return { left: (vw - w) / 2, top: (vh - h) / 2, width: w, height: h };
  }

  function colocar(el, d) {
    el.style.left = d.left + "px"; el.style.top = d.top + "px";
    el.style.width = d.width + "px"; el.style.height = d.height + "px";
  }

  function crearVuelo(src, d) {
    var v = document.createElement("img");
    v.src = src; v.alt = ""; v.className = "vuelo-m";
    v.setAttribute("aria-hidden", "true");
    colocar(v, d);
    document.body.appendChild(v);
    return v;
  }

  // transform que lleva la foto grande (d) a la posición, tamaño y giro del sticker
  function haciaSticker(el, d) {
    var r = el.getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var giro = parseFloat(el.getAttribute("data-giro")) || 0;
    var esc = el.offsetWidth / d.width;
    return "translate(" + (cx - (d.left + d.width / 2)) + "px," + (cy - (d.top + d.height / 2)) + "px) rotate(" + giro + "deg) scale(" + esc + ")";
  }

  function proporcionDe(el) {
    var im = el.querySelector("img");
    return (im.naturalWidth && im.naturalHeight) ? im.naturalWidth / im.naturalHeight : im.width / im.height;
  }

  function abrir(el) {
    if (animando || !visor.hidden) return;
    animando = true; origen = el;
    var mini = el.querySelector("img");
    var prop = proporcionDe(el);
    var d = destino(prop);

    visorImg.alt = mini.alt;
    colocar(visorImg, d);
    visor.classList.remove("listo", "sale");
    visorImg.src = el.getAttribute("data-grande");       // empieza a bajar la foto grande
    visor.hidden = false;
    galeria.style.overflow = "hidden";                      // la página no se mueve con el visor abierto
    botonX.focus({ preventScroll: true });

    function terminar() {
      visor.classList.add("listo");
      if (volando) { volando.remove(); volando = null; }
      animando = false;
    }
    function cuandoCargue(fn) {
      if (visorImg.complete && visorImg.naturalWidth) fn();
      else { visorImg.onload = fn; visorImg.onerror = fn; }
    }

    if (reducido || !mini.animate) { el.style.visibility = "hidden"; cuandoCargue(terminar); return; }

    volando = crearVuelo(mini.currentSrc || mini.src, d);
    el.style.visibility = "hidden";
    var a = volando.animate([
      { transform: haciaSticker(el, d), offset: 0, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" },
      { transform: "translate(0,0) rotate(0deg) scale(1.07)", offset: 0.72, easing: "ease-in-out" },
      { transform: "translate(0,0) rotate(0deg) scale(1)", offset: 1 }
    ], { duration: 560, fill: "forwards" });
    a.onfinish = function () { cuandoCargue(terminar); };   // espera a que la foto grande esté lista
  }

  function cerrar() {
    if (animando || visor.hidden) return;
    var el = origen;
    function fin() {
      if (volando) { volando.remove(); volando = null; }
      visor.hidden = true; visor.classList.remove("listo", "sale");
      if (el) { el.style.visibility = ""; el.focus({ preventScroll: true }); }
      galeria.style.overflow = "";
      animando = false;
    }
    if (reducido || !el || !el.animate) { fin(); return; }
    animando = true;
    var d = destino(visorImg.naturalWidth ? visorImg.naturalWidth / visorImg.naturalHeight : proporcionDe(el));
    volando = crearVuelo(visorImg.currentSrc || visorImg.src, d);
    visor.classList.remove("listo");        // el visor deja de mostrar la foto; la lleva el clon
    visor.classList.add("sale");
    var b = volando.animate([
      { transform: "translate(0,0) rotate(0deg) scale(1)", offset: 0, easing: "ease-out" },
      { transform: "translate(0,0) rotate(0deg) scale(1.05)", offset: 0.15, easing: "cubic-bezier(0.5, 0, 0.2, 1)" },
      { transform: haciaSticker(el, d), offset: 1 }
    ], { duration: 520, fill: "forwards" });
    b.onfinish = fin;
  }

  stickers.forEach(function (s) { s.addEventListener("click", function () { abrir(s); }); });
  visor.addEventListener("click", cerrar);                 // tocar en cualquier parte lo cierra
  document.addEventListener("keydown", function (e) {
    if (visor.hidden) return;
    if (e.key === "Escape") { e.stopImmediatePropagation(); cerrar(); }
    else if (e.key === "Tab") { e.preventDefault(); botonX.focus(); }   // el foco se queda en el visor
  }, true);

  // si giran el celular o cambian el tamaño con el visor abierto, la foto se vuelve a centrar
  window.addEventListener("resize", function () {
    if (visor.hidden || animando) return;
    var prop = visorImg.naturalWidth ? visorImg.naturalWidth / visorImg.naturalHeight : 1;
    colocar(visorImg, destino(prop));
  });
})();
