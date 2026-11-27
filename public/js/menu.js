// Menú hamburguesa (móvil): abre/cierra el panel de enlaces
(function () {
  var botones = document.querySelectorAll(".hamb");
  if (!botones.length) return;

  function cerrar(contenedor, boton) {
    contenedor.classList.remove("abierto-menu");
    boton.setAttribute("aria-expanded", "false");
  }

  botones.forEach(function (boton) {
    var contenedor = boton.parentElement;

    boton.addEventListener("click", function () {
      var abrir = !contenedor.classList.contains("abierto-menu");
      contenedor.classList.toggle("abierto-menu", abrir);
      boton.setAttribute("aria-expanded", abrir ? "true" : "false");
    });

    // Al tocar un enlace, el panel se cierra
    contenedor.querySelectorAll(".panel a").forEach(function (a) {
      a.addEventListener("click", function () { cerrar(contenedor, boton); });
    });

    // Toque fuera del menú
    document.addEventListener("click", function (e) {
      if (!contenedor.contains(e.target)) cerrar(contenedor, boton);
    });

    // Escape cierra solo el menú (antes de que otras teclas lo usen)
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && contenedor.classList.contains("abierto-menu")) {
        e.stopImmediatePropagation();
        cerrar(contenedor, boton);
        boton.focus();
      }
    }, true);

    window.addEventListener("resize", function () { cerrar(contenedor, boton); });
    window.addEventListener("hashchange", function () { cerrar(contenedor, boton); });
  });
})();
