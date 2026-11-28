// Envío del formulario de CUSTOMS sin salir de la página, con imágenes de referencia
(function () {
  var form = document.getElementById("form-customs");
  if (!form) return;
  var estado = document.getElementById("estado");
  var boton = form.querySelector("button[type=submit]");
  var archivo = document.getElementById("archivo");
  var previas = document.getElementById("previas");
  var referencia = document.getElementById("referencia");
  var popup = document.getElementById("popup");
  var cerrar = document.getElementById("popup-cerrar");
  var lienzo = document.getElementById("confeti");
  // Si llegan desde ADQUIRIR en el catálogo (/inquiries/?pieza=CLAVE), el mensaje ya viene escrito,
  // con el nombre de la pieza en el idioma actual (y si cambian de idioma, se actualiza solo).
  var pidioClave = "", ultimoTexto = "";
  function textoPedido() {
    var i = window.idioma;
    var nombre = (i && i.texto("pieza." + pidioClave)) || pidioClave;   // clave desconocida: se usa tal cual
    return ((i && i.texto("inq.quiero")) || "QUIERO ADQUIRIR LA PIEZA: ") + nombre.slice(0, 80).toUpperCase() + "\n";
  }
  try {
    pidioClave = (new URLSearchParams(window.location.search).get("pieza") || "").slice(0, 80);
    if (pidioClave && !form.mensaje.value) {
      ultimoTexto = textoPedido();
      form.mensaje.value = ultimoTexto;
    }
  } catch (_) {}
  document.addEventListener("idioma-cambio", function () {
    if (!pidioClave || !ultimoTexto) return;
    var v = form.mensaje.value;
    if (v.indexOf(ultimoTexto) !== 0) return;      // la persona ya editó esa línea: no se toca
    var nuevo = textoPedido();
    form.mensaje.value = nuevo + v.slice(ultimoTexto.length);
    ultimoTexto = nuevo;
  });
  var MAX = 3;
  var LADO = 1600;          // lado mayor, en píxeles
  var imagenes = [];        // { datos: base64 jpeg, url: data URL }
  var pendientes = 0;

  function mostrar(clave, tipo) {
    estado.hidden = false;
    estado.className = "estado " + (tipo || "");
    estado.setAttribute("data-i18n", clave);
    if (window.idioma) window.idioma.aplicar();
  }

  function ocultar() { estado.hidden = true; }

  /* ---------- Imágenes: se reducen en el navegador antes de enviarse ---------- */
  function reducir(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var w = img.naturalWidth, h = img.naturalHeight;
        if (!w || !h) { URL.revokeObjectURL(url); return reject(new Error("vacia")); }
        var k = Math.min(1, LADO / Math.max(w, h));
        var c = document.createElement("canvas");
        c.width = Math.round(w * k); c.height = Math.round(h * k);
        var ctx = c.getContext("2d");
        ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);   // PNG con transparencia
        ctx.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        var data = c.toDataURL("image/jpeg", 0.85);
        resolve({ url: data, datos: data.split(",")[1] });
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("lectura")); };
      img.src = url;
    });
  }

  function dibujar() {
    previas.innerHTML = "";
    imagenes.forEach(function (im, i) {
      var caja = document.createElement("div");
      caja.className = "previa";
      var foto = document.createElement("img");
      foto.src = im.url; foto.alt = "";
      var x = document.createElement("button");
      x.type = "button"; x.textContent = "×";
      x.setAttribute("data-i18n-aria", "inq.quitar");
      x.addEventListener("click", function () { imagenes.splice(i, 1); dibujar(); ocultar(); });
      caja.appendChild(foto); caja.appendChild(x);
      previas.appendChild(caja);
    });
    if (window.idioma) window.idioma.aplicar();
    var llena = imagenes.length >= MAX;
    archivo.disabled = llena;
    referencia.classList.toggle("llena", llena);   // con 3 imágenes se oculta el botón de agregar
  }

  archivo.addEventListener("change", function () {
    var libres = MAX - imagenes.length;
    var lista = Array.prototype.slice.call(archivo.files || [], 0, Math.max(libres, 0));
    archivo.value = "";
    if (!lista.length) return;
    ocultar();
    var fallo = false;
    pendientes += lista.length;
    boton.disabled = true;
    Promise.all(lista.map(function (f) {
      return reducir(f).then(function (r) { imagenes.push(r); }, function () { fallo = true; })
        .then(function () { pendientes--; });
    })).then(function () {
      dibujar();
      if (pendientes === 0) boton.disabled = false;
      if (fallo) mostrar("inq.imgerror", "error");
    });
  });

  /* ---------- Confeti: explota desde la parte de abajo ---------- */
  var COLORES = ["#ff9d2e", "#f2ece4", "#d7263d", "#ffc477", "#a89fae", "#e8543f"];
  var animacion = null;

  function confeti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = window.innerWidth, H = window.innerHeight;
    lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
    var ctx = lienzo.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var G = 0.33, ARRASTRE = 0.992;
    var piezas = [];
    var porRafaga = W < 600 ? 70 : 120;

    function rafaga(x, centro, abre) {
      for (var i = 0; i < porRafaga; i++) {
        var ang = (centro + (Math.random() - 0.5) * abre) * Math.PI / 180;
        // velocidad calculada para que unas piezas lleguen a media pantalla y otras casi arriba
        var v = Math.sqrt(2 * G * H * (0.45 + Math.random() * 0.6)) * 1.12;
        piezas.push({
          x: x, y: H + 8,
          vx: Math.cos(ang) * v, vy: Math.sin(ang) * v,
          w: 6 + Math.random() * 7, h: 4 + Math.random() * 6,
          r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4,
          bal: Math.random() * 6.28, color: COLORES[(Math.random() * COLORES.length) | 0],
          vida: 0, dur: 170 + Math.random() * 90
        });
      }
    }
    var tandas = [
      [0,    function () { rafaga(W * 0.5, -90, 70); }],
      [180,  function () { rafaga(W * 0.08, -62, 40); rafaga(W * 0.92, -118, 40); }],
      [520,  function () { rafaga(W * 0.5, -90, 85); }]
    ];

    cancelAnimationFrame(animacion);
    var inicio = performance.now(), ultimo = inicio;

    function cuadro(t) {
      var k = Math.min((t - ultimo) / 16.67, 3); ultimo = t;
      var ms = t - inicio;
      while (tandas.length && ms >= tandas[0][0]) tandas.shift()[1]();

      ctx.clearRect(0, 0, W, H);
      var vivas = 0;
      for (var i = 0; i < piezas.length; i++) {
        var p = piezas[i];
        p.vida += k;
        if (p.vida > p.dur || p.y > H + 40) continue;
        vivas++;
        p.vx *= Math.pow(ARRASTRE, k); p.vy = p.vy * Math.pow(ARRASTRE, k) + G * k;
        p.x += p.vx * k; p.y += p.vy * k; p.r += p.vr * k; p.bal += 0.12 * k;
        var alfa = p.vida > p.dur - 40 ? Math.max((p.dur - p.vida) / 40, 0) : 1;
        ctx.save();
        ctx.globalAlpha = alfa;
        ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.scale(1, Math.cos(p.bal));                 // giro 3D de cada papelito
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (vivas > 0 || tandas.length) animacion = requestAnimationFrame(cuadro);
      else ctx.clearRect(0, 0, W, H);
    }
    animacion = requestAnimationFrame(cuadro);
  }

  /* ---------- Popup de confirmación ---------- */
  var antesDelPopup = null;

  function abrirPopup() {
    antesDelPopup = document.activeElement;
    popup.hidden = false;
    document.body.style.overflow = "hidden";
    if (window.idioma) window.idioma.aplicar();
    cerrar.focus({ preventScroll: true });
    confeti();
  }

  function cerrarPopup() {
    popup.hidden = true;
    document.body.style.overflow = "";
    cancelAnimationFrame(animacion);
    var ctx = lienzo.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, lienzo.width, lienzo.height);
    if (antesDelPopup && antesDelPopup.focus) antesDelPopup.focus({ preventScroll: true });
  }

  cerrar.addEventListener("click", cerrarPopup);
  popup.addEventListener("click", function (e) { if (e.target === popup) cerrarPopup(); });
  document.addEventListener("keydown", function (e) {
    if (popup.hidden) return;
    if (e.key === "Escape") cerrarPopup();
    if (e.key === "Tab") { e.preventDefault(); cerrar.focus(); }   // el foco se queda en el popup
  });

  /* ---------- Envío ---------- */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (boton.disabled || pendientes > 0) return;
    boton.disabled = true;
    mostrar("inq.enviando", "");

    var datos = {
      nombre: form.nombre.value,
      correo: form.correo.value,
      mensaje: form.mensaje.value,
      web: form.web ? form.web.value : "",
      idioma: window.idioma ? window.idioma.obtener() : "es",
      imagenes: imagenes.map(function (im) { return im.datos; })
    };

    fetch("/api/customs", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(datos)
    })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && j.ok }; }); })
      .then(function (res) {
        if (res.ok) {
          form.reset();
          imagenes = []; dibujar();
          form.classList.add("enviado");
          var intro = document.getElementById("intro");
          if (intro) intro.hidden = true;   // ya no hace falta el texto de invitación
          mostrar("inq.ok", "ok");
          abrirPopup();
        } else {
          boton.disabled = false;
          mostrar("inq.error", "error");
        }
      })
      .catch(function () {
        boton.disabled = false;
        mostrar("inq.error", "error");
      });
  });
})();
