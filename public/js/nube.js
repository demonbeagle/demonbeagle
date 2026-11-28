// INSTAGRAM del INICIO: copias del logo repartidas alrededor del texto.
// Cada visita genera tamaños, giros y lugares distintos, siempre sin tapar el texto.
(function () {
  var zona = document.getElementById("instagram");
  var nube = document.getElementById("ig-nube");
  var texto = document.getElementById("ig-enlace");
  if (!zona || !nube || !texto) return;

  var semilla = Math.floor(Math.random() * 4294967296);   // una por visita: al cambiar el tamaño se acomodan igual
  function azar(s) { return function () { s |= 0; s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  // Cuántos logos intenta poner. Para volver a como estaba antes: escritorio 16, movil 11.
  var CUANTOS = { escritorio: 26, movil: 17 };

  var anchoPrevio = 0, claveVieja = "";

  function armar() {
    var W = zona.clientWidth, H = zona.clientHeight;
    if (!W || !H) return;
    var clave = W + "x" + H + "x" + texto.offsetWidth;
    if (clave === claveVieja) return;          // nada cambió: no se vuelve a animar
    claveVieja = clave;
    anchoPrevio = W;
    var rnd = azar(semilla);
    nube.innerHTML = "";

    var movil = W < 640;
    var cuantos = movil ? CUANTOS.movil : CUANTOS.escritorio;
    var base = Math.min(W, 1000);
    var tw = texto.offsetWidth, th = texto.offsetHeight;
    var cx = W / 2, cy = H / 2;
    var puestos = [];

    for (var n = 0; n < cuantos; n++) {
      var ok = false, intentos = 0, x, y, tam;
      while (!ok && intentos++ < 250) {
        tam = Math.max(movil ? 38 : 56, base * (0.08 + rnd() * 0.12));
        // reparto en forma de óvalo alrededor del texto (más cerca del centro que en las orillas)
        var ang = rnd() * Math.PI * 2, rad = Math.sqrt(rnd());
        var aireY = 16 + tam * 0.1;   // aire arriba y abajo: no se pegan a las barras de la sección
        x = cx + Math.cos(ang) * (W / 2 - tam / 2) * rad;
        y = cy + Math.sin(ang) * (H / 2 - tam / 2 - aireY) * rad;
        // lejos del texto (rectángulo + holgura según el tamaño del logo)
        var dx = Math.max(Math.abs(x - cx) - tw / 2, 0), dy = Math.max(Math.abs(y - cy) - th / 2, 0);
        if (Math.sqrt(dx * dx + dy * dy) < tam * 0.62 + 8) continue;
        // sin amontonarse entre sí
        ok = puestos.every(function (p) { return Math.hypot(p.x - x, p.y - y) > (p.t + tam) * 0.5 * 0.95; });
      }
      if (!ok) continue;
      puestos.push({ x: x, y: y, t: tam });
      var im = new Image();
      im.src = "/img/logo-linea.webp"; im.alt = ""; im.className = "ig-logo"; im.decoding = "async";
      im.width = Math.round(tam); im.height = Math.round(tam * 0.92);
      im.style.left = (x - tam / 2).toFixed(1) + "px";
      im.style.top = (y - tam * 0.46).toFixed(1) + "px";
      im.style.width = tam.toFixed(1) + "px";
      im.style.setProperty("--giro", Math.round((rnd() - 0.5) * 70) + "deg");
      im.style.setProperty("--retardo", (n * 0.04).toFixed(2) + "s");
      if (rnd() < 0.5) im.style.scale = "-1 1";   // algunos de espejo
      nube.appendChild(im);
    }
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      Array.prototype.forEach.call(nube.children, function (el) { el.classList.add("on"); });
    }); });
  }

  armar();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(armar);
  window.addEventListener("load", armar);
  var t;
  window.addEventListener("resize", function () {
    clearTimeout(t);
    t = setTimeout(function () { if (Math.abs(zona.clientWidth - anchoPrevio) > 8) armar(); }, 200);   // la barra del navegador móvil solo cambia el alto: se ignora
  });
})();
