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

  /* ---------- Acomodo: franja baja, stickers mezclados distinto en cada visita (como la nube de Instagram) ---------- */
  var seccion = muro.parentNode;
  var titulo = seccion.querySelector(".muro-titulo");
  var semilla = 20261202;   // fija: el collage se ve igual en cada visita
  function azar(s) { return function () { s |= 0; s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  var anchoPrevio = 0, claveVieja = "";

  function colocarTodo() {
    var W = seccion.clientWidth, H = seccion.clientHeight;
    if (!W || !H) return;
    var clave = W + "x" + H;
    if (clave === claveVieja) return;
    claveVieja = clave; anchoPrevio = W;
    var rnd = azar(semilla);
    var movil = W < 640, hueco = 0, sale = 0.2;     // sale: cuánto puede salirse de la franja (fracción del sticker)
    var datos = stickers.map(function (el) {
      var im = el.querySelector("img");
      return { el: el, f: parseFloat(el.style.getPropertyValue("--f")) || 1, r: (im.width / im.height) || 1 };
    });
    // Collage tipo laptop: stickers grandes, amontonados, con traslape pequeño para que se alcancen a ver sus bordes.
    function traslape(a, b) {
      var ix = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), iy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (ix <= 0 || iy <= 0) return 0;
      return (ix * iy) / Math.min(a.w * a.h, b.w * b.h);
    }
    var lista = null, base = Math.sqrt(W * H * 3.2 / datos.reduce(function (t, d) { return t + d.f * d.f / d.r; }, 0));
    for (var vuelta = 0; vuelta < 60 && !lista; vuelta++, base *= 0.97) {
      var cajas = datos.map(function (d) {
        var w = base * d.f, h = w / d.r;
        if (h > H * 0.92) { h = H * 0.92; w = h * d.r; }
        return { d: d, w: w, h: h };
      }).sort(function (a, b) { return b.w * b.h - a.w * a.h; });
      var puestas = [], bien = true, NX = 48, NY = 18, cub = new Uint8Array(NX * NY);
      for (var i = 0; i < cajas.length && bien; i++) {
        var c = cajas[i], mejor = null, mejorDist = -1;
        for (var k = 0; k < 500; k++) {
          var x = -c.w * sale + rnd() * (W - c.w + 2 * c.w * sale);
          var y = -c.h * sale + rnd() * (H - c.h + 2 * c.h * sale);
          var cand = { x: x, y: y, w: c.w, h: c.h }, ok = true;
          for (var j = 0; j < puestas.length; j++) { if (traslape(cand, puestas[j]) > 0.38) { ok = false; break; } }
          if (!ok) continue;
          // gana el lugar que tapa más huecos de la franja (así se llena parejo, como un collage)
          var nuevo = 0, i0 = Math.max(0, Math.floor(x / W * NX)), i1 = Math.min(NX - 1, Math.floor((x + c.w) / W * NX));
          var j0 = Math.max(0, Math.floor(y / H * NY)), j1 = Math.min(NY - 1, Math.floor((y + c.h) / H * NY));
          for (var gy = j0; gy <= j1; gy++) for (var gx = i0; gx <= i1; gx++) if (!cub[gy * NX + gx]) nuevo++;
          if (nuevo > mejorDist) { mejorDist = nuevo; mejor = cand; }
        }
        if (!mejor) { bien = false; break; }
        mejor.d = c.d; puestas.push(mejor);
        for (var gy2 = Math.max(0, Math.floor(mejor.y / H * NY)); gy2 <= Math.min(NY - 1, Math.floor((mejor.y + mejor.h) / H * NY)); gy2++)
          for (var gx2 = Math.max(0, Math.floor(mejor.x / W * NX)); gx2 <= Math.min(NX - 1, Math.floor((mejor.x + mejor.w) / W * NX)); gx2++) cub[gy2 * NX + gx2] = 1;
      }
      if (bien) lista = puestas;
    }
    if (!lista) return;
    var zs = lista.map(function (_, i) { return i; });
    for (var q = zs.length - 1; q > 0; q--) { var r2 = Math.floor(rnd() * (q + 1)), tz = zs[q]; zs[q] = zs[r2]; zs[r2] = tz; }
    lista.forEach(function (p, i) { p.d.el.style.zIndex = String(zs[i] + 1); });
    lista.forEach(function (p) {
      p.d.el.style.left = p.x.toFixed(1) + "px";
      p.d.el.style.top = p.y.toFixed(1) + "px";
      p.d.el.style.width = p.w.toFixed(1) + "px";
    });
  }

  /* ---------- Entrada: al llegar a la pantalla por primera vez, aparecen despacio (en orden revuelto) ---------- */
  var porRevelar = !reducido && "IntersectionObserver" in window;
  if (porRevelar) stickers.forEach(function (s) { s.classList.add("oculto"); });
  colocarTodo();
  if (porRevelar) {
    var io = new IntersectionObserver(function (entradas) {
      if (!entradas.some(function (e) { return e.isIntersecting; })) return;
      io.disconnect();
      var orden = stickers.slice(), rnd2 = azar(semilla ^ 0x9E3779B9);
      for (var i = orden.length - 1; i > 0; i--) { var j = Math.floor(rnd2() * (i + 1)), t = orden[i]; orden[i] = orden[j]; orden[j] = t; }
      orden.forEach(function (s, n) {
        s.style.transitionDelay = (n * 0.08) + "s";
        requestAnimationFrame(function () {
          s.classList.remove("oculto");
          setTimeout(function () { s.style.transitionDelay = ""; }, 1200 + n * 80);
        });
      });
    }, { threshold: 0.25 });
    io.observe(seccion);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(colocarTodo);
  window.addEventListener("load", colocarTodo);
  var tReajuste;
  window.addEventListener("resize", function () {
    clearTimeout(tReajuste);
    tReajuste = setTimeout(function () { if (Math.abs(seccion.clientWidth - anchoPrevio) > 8) colocarTodo(); }, 200);
  });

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
