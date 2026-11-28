// Envío del formulario de CUSTOMS sin salir de la página, con imágenes de referencia
(function () {
  var form = document.getElementById("form-customs");
  if (!form) return;
  var estado = document.getElementById("estado");
  var boton = form.querySelector("button[type=submit]");
  var archivo = document.getElementById("archivo");
  var previas = document.getElementById("previas");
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
    archivo.disabled = imagenes.length >= MAX;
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
          mostrar("inq.ok", "ok");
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
