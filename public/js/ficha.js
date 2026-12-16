// Ficha de la pieza: popup con carrusel, datos y botón ADQUIRIR
(function () {
  var ficha = document.getElementById("ficha");
  if (!ficha) return;

  /* ---------- Datos de cada pieza ----------
     Para agregar otra pieza: una entrada aquí, sus textos en idioma.js (ficha.NOMBRE.desc y .fecha)
     y data-ficha="NOMBRE" en su <article class="pieza">. */
  var LEGENDARIA_DESDE = 10000;   // igual que en main.js
  var FICHAS = {
    ytek: {
      nombre: "YTEK x DEMONBEAGLE",
      ig: "https://www.instagram.com/reel/De2aU9lSNL0/",
      nombreI18n: "pieza.ytek",
      precio: 43700,                 // en pesos (2,300 USD x 19)
      dim: "ficha.ytek.dim",
      fecha: "ficha.ytek.fecha",
      desc: "ficha.ytek.desc",
      nota: "ficha.ytek.nota",
      fotos: ["/img/stock/ytek-1.jpg", "/img/stock/ytek-2.jpg", "/img/stock/ytek-3.jpg", "/img/stock/ytek-4.jpg", "/img/stock/ytek.webp"]
    },
    "tempo": {
      nombre: "TEMPO",
      ig: "https://www.instagram.com/p/Dg1JjpWRuvj/",
      nombreI18n: "pieza.tempo",
      precio: 5000,                 // en pesos
      dim: "ficha.tempo.dim",
      fecha: "ficha.tempo.fecha",
      desc: "ficha.tempo.desc",
      nota: "ficha.tempo.nota",
      fotos: ["/img/stock/tempo-pared.jpg", "/img/stock/tempo-1.webp", "/img/stock/tempo-2.jpg", "/img/stock/tempo.webp"]
    },
    "snoopy-rojo": {
      nombre: "MF SNOOPY (ROJO)",
      nombreI18n: "pieza.snoopy-rojo",
      precio: 2000,                 // en pesos
      dim: "ficha.snoopy-rojo.dim",
      fecha: "ficha.snoopy-rojo.fecha",
      desc: "ficha.snoopy-rojo.desc",
      nota: "ficha.snoopy-rojo.nota",
      fotos: ["/img/stock/snoopy-rojo.webp", "/img/stock/snoopy-pared.jpg", "/img/stock/snoopy-back.jpg"]
    },
    "snoopy-amarillo": {
      nombre: "MF SNOOPY (GOLD)",
      nombreI18n: "pieza.snoopy-amarillo",
      precio: 2000,                 // en pesos
      dim: "ficha.snoopy-amarillo.dim",
      fecha: "ficha.snoopy-amarillo.fecha",
      desc: "ficha.snoopy-amarillo.desc",
      nota: "ficha.snoopy-amarillo.nota",
      fotos: ["/img/stock/snoopy-amarillo.webp", "/img/stock/snoopy-pared-amarillo.jpg", "/img/stock/snoopy-back.jpg"]
    },
    "snoopy-gris": {
      nombre: "MF SNOOPY (GRIS)",
      nombreI18n: "pieza.snoopy-gris",
      vendida: true,                 // pieza vendida: no se puede adquirir
      precio: 2000,                 // en pesos
      dim: "ficha.snoopy-gris.dim",
      fecha: "ficha.snoopy-gris.fecha",
      desc: "ficha.snoopy-gris.desc",
      nota: "ficha.snoopy-gris.nota",
      fotos: ["/img/stock/snoopy-gris.webp", "/img/stock/snoopy-pared-gris.jpg", "/img/stock/snoopy-back.jpg"]
    },
    "purple-haze": {
      nombre: "PURPLE HAZE",
      ig: "https://www.instagram.com/p/Df7-rVPimS9/",
      nombreI18n: "pieza.purple-haze",
      vendida: true,                 // pieza vendida: no se puede adquirir
      precio: 1140,                 // en pesos (60 USD x 19)
      dim: "ficha.purple-haze.dim",
      fecha: "ficha.purple-haze.fecha",
      desc: "ficha.purple-haze.desc",
      nota: "ficha.purple-haze.nota",
      fotos: ["/img/stock/purple-haze-pared.jpg", "/img/stock/purple-haze-1.jpg", "/img/stock/purple-haze-2.jpg", "/img/stock/purple-haze.webp"]
    },
    "void-mirror": {
      nombre: "VOID MIRROR",
      ig: "https://www.instagram.com/p/Df7-rVPimS9/",
      nombreI18n: "pieza.void-mirror",
      vendida: true,                 // pieza vendida: no se puede adquirir
      precio: 1140,                 // en pesos (60 USD x 19)
      dim: "ficha.void-mirror.dim",
      fecha: "ficha.void-mirror.fecha",
      desc: "ficha.void-mirror.desc",
      nota: "ficha.void-mirror.nota",
      fotos: ["/img/stock/void-mirror-pared.jpg", "/img/stock/void-mirror-1.jpg", "/img/stock/void-mirror-2.jpg", "/img/stock/void-mirror.webp"]
    },
    "neo-brick": {
      nombre: "NEO BRICK",
      ig: "https://www.instagram.com/p/Df7-rVPimS9/",
      nombreI18n: "pieza.neo-brick",
      precio: 1140,                 // en pesos (60 USD x 19)
      dim: "ficha.neo-brick.dim",
      fecha: "ficha.neo-brick.fecha",
      desc: "ficha.neo-brick.desc",
      nota: "ficha.neo-brick.nota",
      fotos: ["/img/stock/neo-brick-pared.jpg", "/img/stock/neo-brick-1.jpg", "/img/stock/neo-brick-2.jpg", "/img/stock/neo-brick.webp"]
    },
    eva01: {
      nombre: "EVA 01",
      nombreI18n: "pieza.eva01",
      precio: 3420,                  // en pesos (180 USD x 19)
      dim: "ficha.eva01.dim",
      fecha: "ficha.eva01.fecha",
      desc: "ficha.eva01.desc",
      nota: "ficha.eva01.nota",
      fotos: ["/img/stock/eva01-1.jpg", "/img/stock/eva01-2.jpg", "/img/stock/eva01-3.jpg", "/img/stock/eva01.webp"]
    },
    ojo: {
      nombre: "OJO FLAMEANTE",
      ig: "https://www.instagram.com/reel/DW1rjAWgiqp/",
      nombreI18n: "pieza.ojo",
      precio: 3420,                  // en pesos (180 USD x 19)
      dim: "ficha.ojo.dim",
      fecha: "ficha.ojo.fecha",
      desc: "ficha.ojo.desc",
      nota: "ficha.ojo.nota",
      fotos: ["/img/stock/ojo-2.jpg", "/img/stock/ojo.webp"]
    },
    lobo: {
      nombre: "LOBO ESTEPARIO",
      ig: "https://www.instagram.com/p/DcbsdJrmhiR/?img_index=1",
      nombreI18n: "pieza.lobo",
      vendida: true,                 // pieza vendida: no se puede adquirir (DATOS DE EJEMPLO: ajustar fecha, medidas y descripcion)
      precio: 8000,// en pesos (EJEMPLO: ajustar)
      dim: "ficha.lobo.dim",
      fecha: "ficha.lobo.fecha",
      desc: "ficha.lobo.desc",
      fotos: ["/img/stock/lobo-1.jpg", "/img/stock/lobo-2.jpg", "/img/stock/lobo-3.jpg", "/img/stock/lobo.webp"]
    },
    astro: {
      nombre: "ASTRO BOY",
      ig: "https://www.instagram.com/reel/DXNMkCsEpHX/",
      nombreI18n: "pieza.astro",
      vendida: true,                 // pieza vendida: no se puede adquirir (DATOS DE EJEMPLO: ajustar fecha, medidas y descripcion)
      precio: 16000,// en pesos (EJEMPLO: ajustar)
      dim: "ficha.astro.dim",
      fecha: "ficha.astro.fecha",
      desc: "ficha.astro.desc",
      fotos: ["/img/stock/astro-1.jpg", "/img/stock/astro-2.jpg", "/img/stock/astro.webp"]
    },
    dualidad: {
      nombre: "RENGOKU X AKAZA",
      ig: "https://www.instagram.com/p/Dd7isG6j8ih/?img_index=1",
      nombreI18n: "pieza.dualidad",
      vendida: true,                 // pieza vendida: no se puede adquirir (DATOS DE EJEMPLO: ajustar fecha, medidas y descripcion)
      precio: 8000,// en pesos (EJEMPLO: ajustar)
      dim: "ficha.dualidad.dim",
      fecha: "ficha.dualidad.fecha",
      desc: "ficha.dualidad.desc",
      fotos: ["/img/stock/dualidad.webp"]
    },
    ventana: {
      nombre: "GOBLIN",
      ig: "https://www.instagram.com/reel/DY-UiwFBP5u/",
      nombreI18n: "pieza.ventana",
      vendida: true,                 // pieza vendida: no se puede adquirir (DATOS DE EJEMPLO: ajustar fecha, medidas y descripcion)
      precio: 5000,// en pesos (EJEMPLO: ajustar)
      dim: "ficha.ventana.dim",
      fecha: "ficha.ventana.fecha",
      desc: "ficha.ventana.desc",
      fotos: ["/img/stock/ventana-1.jpg", "/img/stock/ventana-2.jpg", "/img/stock/ventana.webp"]
    },
    rhcp: {
      nombre: "RHCP MAYA",
      ig: "https://www.instagram.com/p/DRKus2fEpio/?img_index=1",
      nombreI18n: "pieza.rhcp",
      vendida: true,                 // pieza vendida: no se puede adquirir
      precio: 13000,                 // en pesos
      dim: "ficha.rhcp.dim",
      fecha: "ficha.rhcp.fecha",
      desc: "ficha.rhcp.desc",
      fotos: ["/img/stock/rhcp-1.jpg", "/img/stock/rhcp-2.jpg", "/img/stock/rhcp-3.jpg", "/img/stock/rhcp.webp"]
    },
    eclipse: {
      nombre: "ECLIPSE GUTS",
      ig: "https://www.instagram.com/reel/DUB0W9REtqU/",
      nombreI18n: "pieza.eclipse",
      vendida: true,                 // pieza vendida: no se puede adquirir
      precio: 8000,                  // en pesos
      dim: "ficha.eclipse.dim",
      fecha: "ficha.eclipse.fecha",
      desc: "ficha.eclipse.desc",
      fotos: ["/img/stock/eclipse-1.jpg", "/img/stock/eclipse-2.jpg", "/img/stock/eclipse-3.jpg", "/img/stock/eclipse.webp"]
    }
  };

  var caja = document.getElementById("ficha-caja");
  var botonX = document.getElementById("ficha-x");
  var pista = document.getElementById("car-pista");
  var puntos = document.getElementById("car-puntos");
  var car = document.getElementById("car");
  var prev = document.getElementById("car-prev");
  var next = document.getElementById("car-next");
  var elNombre = document.getElementById("ficha-nombre");
  var elDim = document.getElementById("ficha-dim");
  var elFecha = document.getElementById("ficha-fecha");
  var elDesc = document.getElementById("ficha-desc");
  var elNota = document.getElementById("ficha-nota");
  var elPrecio = document.getElementById("ficha-precio");
  var elAdquirir = document.getElementById("ficha-adquirir");
  var elVendida = document.getElementById("ficha-vendida");
  var elIg = document.getElementById("ficha-ig");
  var elSep = document.getElementById("ficha-sep");
  var elWa = document.getElementById("ficha-wa");
  var claveActual = null;

  var actual = 0, total = 0, quien = null;

  // Nombre de la pieza en el idioma actual
  function nombreDe(d) { return (window.idioma && d.nombreI18n && window.idioma.texto(d.nombreI18n)) || d.nombre; }

  /* ---------- Carrusel sencillo ---------- */
  function ir(i) {
    if (!total) return;
    actual = (i + total) % total;
    pista.style.transform = "translateX(" + (-actual * 100) + "%)";
    Array.prototype.forEach.call(puntos.children, function (p, k) {
      p.classList.toggle("on", k === actual);
      p.setAttribute("aria-current", k === actual ? "true" : "false");
    });
    Array.prototype.forEach.call(pista.children, function (s, k) { s.setAttribute("aria-hidden", k === actual ? "false" : "true"); });
  }

  prev.addEventListener("click", function () { ir(actual - 1); });
  next.addEventListener("click", function () { ir(actual + 1); });

  // Deslizar con el dedo
  var x0 = null;
  car.addEventListener("pointerdown", function (e) { x0 = e.clientX; });
  car.addEventListener("pointerup", function (e) {
    if (x0 === null) return;
    var dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) ir(actual + (dx < 0 ? 1 : -1));
  });
  car.addEventListener("pointercancel", function () { x0 = null; });

  /* ---------- Abrir y cerrar ---------- */
  // WhatsApp con el mensaje ya escrito: "Hola, me interesa la pieza: <nombre>" en el idioma de quien escribe
  function actualizarWa() {
    if (!elWa || !claveActual || !window.idioma) return;
    var texto = window.idioma.texto("wa.msg") + window.idioma.texto("pieza." + claveActual);
    elWa.href = "https://wa.me/524521201009?text=" + encodeURIComponent(texto);
  }
  document.addEventListener("idioma-cambio", actualizarWa);

  function abrir(clave, origen) {
    var d = FICHAS[clave];
    if (!d || animando) return;
    quien = origen || document.activeElement;

    pista.innerHTML = ""; puntos.innerHTML = "";
    d.fotos.forEach(function (src, i) {
      var s = document.createElement("div");
      s.className = "car-slide";
      if (/\.webp$/.test(src)) s.classList.add("contener");   // la pieza recortada se ve completa, sin cortar
      var im = document.createElement("img");
      im.src = src; im.alt = nombreDe(d) + " " + (i + 1) + "/" + d.fotos.length;
      im.draggable = false; im.decoding = "async";
      if (i > 0) im.loading = "lazy";
      s.appendChild(im); pista.appendChild(s);
      var p = document.createElement("button");
      p.type = "button"; p.className = "car-punto";
      p.setAttribute("aria-label", (i + 1) + "/" + d.fotos.length);
      p.addEventListener("click", function () { ir(i); });
      puntos.appendChild(p);
    });
    total = d.fotos.length;
    var unica = total < 2;
    prev.hidden = unica; next.hidden = unica; puntos.hidden = unica;

    elNombre.textContent = d.nombre;
    if (d.nombreI18n) elNombre.setAttribute("data-i18n", d.nombreI18n); else elNombre.removeAttribute("data-i18n");
    elDim.setAttribute("data-i18n", d.dim);
    elFecha.setAttribute("data-i18n", d.fecha);
    elDesc.setAttribute("data-i18n", d.desc);
    // Nota corta debajo de la descripción (p. ej. la cinta adhesiva incluida); si la pieza no tiene, se oculta
    if (elNota) {
      if (d.nota) { elNota.setAttribute("data-i18n", d.nota); elNota.hidden = false; }
      else { elNota.removeAttribute("data-i18n"); elNota.textContent = ""; elNota.hidden = true; }
    }
    elPrecio.setAttribute("data-precio", String(d.precio));
    elPrecio.setAttribute("data-clave", clave);
    claveActual = clave;
    // Enlace al post de Instagram de la pieza (si la pieza todavía no tiene, se oculta)
    if (elIg) { if (d.ig) { elIg.href = d.ig; elIg.style.display = ""; } else { elIg.style.display = "none"; } }
    // Pieza vendida (es única): con la leyenda "PIEZA VENDIDA" y sin botón ADQUIRIR; se queda el WhatsApp y el Instagram
    var vendida = !!d.vendida;
    if (elVendida) elVendida.style.display = vendida ? "" : "none";
    if (elWa) elWa.style.display = "";
    elAdquirir.style.display = vendida ? "none" : "";
    if (elSep) elSep.style.display = (elIg && elIg.style.display !== "none") ? "" : "none";   // la barra | solo si se ven los dos enlaces
    elAdquirir.href = "/inquiries/?pieza=" + encodeURIComponent(clave);   // la clave; customs.js pone el nombre en el idioma de quien escribe
    caja.classList.toggle("legendaria", d.precio > LEGENDARIA_DESDE && !vendida);   // las vendidas no llevan el fondo dorado

    if (window.idioma) window.idioma.aplicar();
    actualizarWa();
    document.body.style.overflow = "hidden";
    caja.scrollTop = 0;
    ir(0);

    imgOrigen = origen && origen.querySelector ? origen.querySelector("img") : null;
    if (reducido() || !imgOrigen || !imgOrigen.animate) {
      ficha.hidden = false;
      botonX.focus({ preventScroll: true });
      return;
    }
    volarIda(imgOrigen);
  }

  /* ---------- Animación: la pieza vuela hacia el espectador y vuelve a su lugar ---------- */
  var animando = false, imgOrigen = null;
  var SOMBRA_CHICA = "drop-shadow(0 0.3rem 0.6rem rgba(0,0,0,0.45))";
  var SOMBRA_GRANDE = "drop-shadow(0 2.4rem 3.2rem rgba(0,0,0,0.75))";
  var SOMBRA_MEDIA = "drop-shadow(0 1rem 1.8rem rgba(0,0,0,0.6))";

  function reducido() { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }

  // Donde queda la pieza "en grande", centrada en la pantalla
  function rectDestino(img) {
    var r = img.getBoundingClientRect();
    var ar = r.width / r.height || 0.68;
    var vw = window.innerWidth, vh = window.innerHeight;
    var h = Math.min(vh * 0.8, (vw * 0.86) / ar), w = h * ar;
    return { left: (vw - w) / 2, top: (vh - h) / 2, width: w, height: h };
  }

  function crearVuelo(img, d) {
    var v = document.createElement("img");
    v.src = img.currentSrc || img.src; v.alt = ""; v.className = "vuelo";
    v.setAttribute("aria-hidden", "true");
    v.style.left = d.left + "px"; v.style.top = d.top + "px";
    v.style.width = d.width + "px"; v.style.height = d.height + "px";
    document.body.appendChild(v);
    return v;
  }

  // transform que lleva la imagen grande (d) a la posición/tamaño de la tarjeta (o)
  function haciaTarjeta(o, d) {
    var dx = (o.left + o.width / 2) - (d.left + d.width / 2);
    var dy = (o.top + o.height / 2) - (d.top + d.height / 2);
    return "translate(" + dx + "px," + dy + "px) scale(" + (o.width / d.width) + "," + (o.height / d.height) + ")";
  }

  function volarIda(img) {
    animando = true;
    var o = img.getBoundingClientRect(), d = rectDestino(img);
    var v = crearVuelo(img, d);
    img.style.visibility = "hidden";
    ficha.classList.add("preludio");     // se ve el fondo, la caja todavía no
    ficha.hidden = false;
    var a = v.animate([
      { transform: haciaTarjeta(o, d), filter: SOMBRA_CHICA, offset: 0, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" },
      { transform: "translate(0,0) scale(1.1)", filter: SOMBRA_GRANDE, offset: 0.7, easing: "ease-in-out" },
      { transform: "translate(0,0) scale(1)", filter: SOMBRA_MEDIA, offset: 1 }
    ], { duration: 620, fill: "forwards" });
    a.onfinish = function () {
      ficha.classList.remove("preludio");  // aparece el recuadro
      animando = false;
      botonX.focus({ preventScroll: true });
      var f = v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, fill: "forwards" });
      f.onfinish = function () { v.remove(); };
    };
  }

  function terminarCierre() {
    ficha.classList.remove("sale-caja", "sale-fondo", "preludio");
    ficha.hidden = true;
    animando = false;
    if (imgOrigen) imgOrigen.style.visibility = "";
    document.body.style.overflow = "";
    if (quien && quien.focus) quien.focus({ preventScroll: true });
  }

  function cerrar() {
    if (ficha.hidden || animando) return;
    var img = imgOrigen;
    if (reducido() || !img || !img.animate) { terminarCierre(); return; }
    animando = true;
    var d = rectDestino(img);
    var v = crearVuelo(img, d);
    v.style.opacity = "0";
    ficha.classList.add("sale-caja");    // el recuadro se va y queda la foto
    var a = v.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: "forwards" });
    a.onfinish = function () {
      ficha.classList.add("sale-fondo");
      var o = img.getBoundingClientRect();   // por si la tarjeta cambió de lugar
      var b = v.animate([
        { transform: "translate(0,0) scale(1)", filter: SOMBRA_MEDIA, offset: 0, easing: "ease-out" },
        { transform: "translate(0,0) scale(1.07)", filter: SOMBRA_GRANDE, offset: 0.16, easing: "cubic-bezier(0.5, 0, 0.2, 1)" },
        { transform: haciaTarjeta(o, d), filter: SOMBRA_CHICA, offset: 1 }
      ], { duration: 560, fill: "forwards" });
      b.onfinish = function () {
        img.style.visibility = "";           // la foto original vuelve a su sitio
        terminarCierre();
        v.remove();
      };
    };
  }

  document.querySelectorAll(".pieza[data-ficha]").forEach(function (pieza) {
    pieza.addEventListener("click", function () {
      abrir(pieza.getAttribute("data-ficha"), pieza.querySelector(".abrir"));
    });
  });

  botonX.addEventListener("click", cerrar);
  ficha.addEventListener("click", function (e) { if (e.target === ficha) cerrar(); });

  document.addEventListener("keydown", function (e) {
    if (ficha.hidden) return;
    if (e.key === "Escape") { cerrar(); return; }
    if (e.key === "ArrowLeft") { ir(actual - 1); return; }
    if (e.key === "ArrowRight") { ir(actual + 1); return; }
    if (e.key === "Tab") {            // el foco se queda dentro del popup
      var f = Array.prototype.filter.call(caja.querySelectorAll("button, a[href]"), function (el) { return !el.hidden && el.offsetParent !== null; });
      if (!f.length) return;
      var primero = f[0], ultimo = f[f.length - 1];
      if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    }
  });
})();
