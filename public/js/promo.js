// Descuento de temporada en la tienda: banner rojo con cuenta regresiva y precios con descuento.
// Para encenderlo o cambiarlo, solo se edita este bloque.
(function () {
  var PROMO = {
    activo: true,                            // true = el descuento está encendido (dentro de las fechas de abajo)
    inicio: "2026-12-14T00:00:00-08:00",     // desde cuándo (hora de Mexicali / Tijuana)
    fin: "2026-12-25T23:59:59-08:00",        // hasta cuándo: se apaga solo, y el banner y los precios vuelven a la normalidad
    descuento: 0.10,                         // 10%
    excluir: ["ytek"]                        // piezas que NO entran al descuento (la clave de data-ficha)
  };

  // Prueba en la computadora: abrir /stock/?promo=1 (solo funciona en localhost)
  var host = window.location.hostname;
  if ((host === "localhost" || host === "127.0.0.1") && /[?&]promo=1/.test(window.location.search)) {
    PROMO.activo = true;
    PROMO.inicio = "2020-01-01T00:00:00-08:00";
    PROMO.fin = new Date(Date.now() + 238 * 3600 * 1000 + 14 * 60000 + 9000).toISOString();
  }

  // El banner se crea aquí para que salga igual en todas las páginas; al darle click lleva al catálogo
  var banner = document.getElementById("promo");
  if (!banner) {
    banner = document.createElement("a");
    banner.className = "promo";
    banner.id = "promo";
    banner.href = "/stock/";
    banner.hidden = true;
    var txt = document.createElement("span");
    txt.className = "promo-txt";
    txt.setAttribute("data-i18n", "promo.txt");
    txt.textContent = "10% DE DESCUENTO EN LA TIENDA HASTA EL 25 DE DIC · EXCEPTO YTEK";
    banner.appendChild(txt);
    document.body.insertBefore(banner, document.body.firstChild);
  }

  // Altura del banner para que el menú se quede pegado justo debajo
  function medir() {
    document.documentElement.style.setProperty("--promo-h", (banner.hidden ? 0 : banner.offsetHeight) + "px");
  }
  window.addEventListener("resize", medir);
  var ini = new Date(PROMO.inicio).getTime();
  var fin = new Date(PROMO.fin).getTime();
  var vigente = false;

  function enRango() { var n = Date.now(); return PROMO.activo && n >= ini && n < fin; }

  // Cada precio mostrado: normal, o con el precio anterior tachado y el nuevo
  function refrescar() {
    if (!vigente) return;
    var fmt = window.idioma && window.idioma.formato;
    if (!fmt) return;
    var pct = window.idioma.texto("promo.pct") || "-10%";
    document.querySelectorAll("[data-precio]").forEach(function (el) {
      var pieza = el.closest(".pieza");
      var clave = pieza ? pieza.getAttribute("data-ficha") : el.getAttribute("data-clave");
      if (!clave || PROMO.excluir.indexOf(clave) !== -1) return;
      if (pieza ? pieza.classList.contains("vendida") : (document.getElementById("ficha-vendida") || {}).style && document.getElementById("ficha-vendida").style.display !== "none") return;
      var normal = Number(el.getAttribute("data-precio"));
      if (!isFinite(normal) || normal <= 0) return;
      var rebajado = Math.round(normal * (1 - PROMO.descuento));
      if (pieza) {
        // tarjeta: el precio nuevo donde va el precio, y el anterior chiquito y tachado arriba a su izquierda
        el.innerHTML = '<span class="precio-bloque"><span class="precio-ant-mini">' + fmt(normal) + '</span><span class="precio-nuevo">' +
          fmt(rebajado) + '</span></span> <span class="precio-pct">' + pct + '</span>';
      } else {
        // ficha: precio anterior tachado arriba del nuevo
        el.innerHTML = '<span class="precio-ant">' + fmt(normal) + '</span><span class="precio-nuevo">' + fmt(rebajado) +
          '</span> <span class="precio-pct">' + pct + '</span>';
      }
    });
  }

  function revisar() {
    var ahora = enRango();
    if (ahora !== vigente) {
      vigente = ahora;
      if (banner) banner.hidden = !vigente;
      document.documentElement.classList.toggle("promo-on", vigente);   // deja espacio sobre los precios para el precio anterior
      if (window.idioma) window.idioma.aplicar();      // reescribe los precios (con o sin descuento)
      medir();
    }
  }

  window.promo = { refrescar: refrescar };
  revisar();
  setInterval(revisar, 1000);
  document.addEventListener("idioma-cambio", function () { refrescar(); medir(); });
  if (window.ResizeObserver) new ResizeObserver(medir).observe(banner);
})();
