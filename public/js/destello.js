/* Destello de la portada: reproduce video/destello.mp4 (fondo verde) sobre el video de fondo,
   le quita el verde (chroma key en canvas) y, al terminar, muestra el titulo.
   El video no lleva audio. Expone window.destelloPortada(alTerminar). Si algo falla, el titulo aparece igual. */
(function () {
  "use strict";
  var corrio = false;

  // Como en el anime: el titulo aparece entre los destellos, borroso y brillante, y se aclara hasta quedar nitido.
  // Indice = cuadro del video (25 fps); [opacidad, desenfoque px, brillo]
  var CUADROS = [
    [0, 0, 1], [0, 0, 1], [0, 0, 1],
    [1, 9, 2.6], [1, 3, 1.6], [0.7, 12, 3.4], [0.35, 14, 4], [1, 5, 2],
    [1, 2, 1.4], [1, 1, 1.15], [1, 0, 1], [1, 0, 1], [1, 0, 1]
  ];
  var portada = document.getElementById("landing");
  function reveal(k) {
    if (!portada) return;
    var st = portada.style;
    if (k === null) { st.removeProperty("--to"); st.removeProperty("--tb"); st.removeProperty("--tl"); return; }
    var c = CUADROS[k < 0 ? 0 : k >= CUADROS.length ? CUADROS.length - 1 : k];
    st.setProperty("--to", c[0]); st.setProperty("--tb", c[1] + "px"); st.setProperty("--tl", c[2]);
  }

  window.destelloPortada = function (alTerminar) {
    if (corrio) return;
    corrio = true;
    var listo = false;
    function fin() { if (listo) return; listo = true; clearTimeout(tope); if (lienzo) lienzo.style.display = "none"; reveal(null); alTerminar(); }
    var tope = setTimeout(fin, 3000);

    var lienzo = document.getElementById("destello");
    var video = document.getElementById("destello-video");
    var reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!lienzo || !video || reducido) { fin(); return; }

    var ancho = 960, alto = 540;
    var ctx;
    try { ctx = lienzo.getContext("2d", { willReadFrequently: true }); } catch (_) { fin(); return; }
    if (!ctx) { fin(); return; }
    lienzo.width = ancho; lienzo.height = alto;

    var pintando = false;
    function pintar(ahora, meta) {
      if (listo) return;
      reveal(Math.round(((meta && meta.mediaTime != null) ? meta.mediaTime : video.currentTime) * 25));
      try {
        ctx.drawImage(video, 0, 0, ancho, alto);
        var img = ctx.getImageData(0, 0, ancho, alto), d = img.data;
        for (var i = 0; i < d.length; i += 4) {
          var r = d[i], g = d[i + 1], b = d[i + 2];
          var m = r > b ? r : b;
          var v = g - m;                         // que tan verde es (fondo ~ 139)
          if (v > 20) {
            var a = (120 - v) / 95;              // 1 = opaco, 0 = transparente
            a = a < 0 ? 0 : a > 1 ? 1 : a;
            d[i + 3] = a * 255;
            if (g > m) d[i + 1] = m;             // quita el derrame verde del borde
          }
        }
        ctx.putImageData(img, 0, 0);
      } catch (_) { fin(); return; }
      siguiente();
    }
    function siguiente() {
      if (listo) return;
      if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(pintar);
      else requestAnimationFrame(pintar);
    }

    video.addEventListener("ended", fin);
    video.addEventListener("error", fin);
    video.addEventListener("playing", function () { if (!pintando) { pintando = true; lienzo.style.display = "block"; siguiente(); } });

    video.muted = true;
    var p = video.play();
    if (p && p.catch) p.catch(fin);
  };
})();
