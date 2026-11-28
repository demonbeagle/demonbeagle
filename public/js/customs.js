// Envío del formulario de CUSTOMS sin salir de la página
(function () {
  var form = document.getElementById("form-customs");
  if (!form) return;
  var estado = document.getElementById("estado");
  var boton = form.querySelector("button[type=submit]");

  function mostrar(clave, tipo) {
    estado.hidden = false;
    estado.className = "estado " + (tipo || "");
    estado.setAttribute("data-i18n", clave);
    if (window.idioma) window.idioma.aplicar();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (boton.disabled) return;
    boton.disabled = true;
    mostrar("inq.enviando", "");

    var datos = {
      nombre: form.nombre.value,
      correo: form.correo.value,
      mensaje: form.mensaje.value,
      web: form.web ? form.web.value : "",
      idioma: window.idioma ? window.idioma.obtener() : "es"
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
