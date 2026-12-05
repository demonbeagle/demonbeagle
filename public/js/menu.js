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

// Logo: si la página está más abajo del inicio, sube al principio; si ya está arriba, sigue su enlace normal
(function () {
  var logo = document.querySelector(".menu .marca");
  if (!logo) return;
  logo.addEventListener("click", function (e) {
    if (window.scrollY > 4) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
})();

// Al bajar por la página las opciones del menú se desvanecen; al subir (o estar arriba) reaparecen
(function () {
  var cab = document.querySelector(".menu, .galeria-cabecera");
  if (!cab) return;
  var zona = document.getElementById("galeria");          // en el inicio el scroll es del contenedor, no de la ventana
  var fuente = zona || window;
  var ultimo = 0;

  function posicion() { return zona ? zona.scrollTop : window.scrollY; }

  function mostrar(ver) {
    if (cab.classList.contains("menu-oculto") === !ver) return;
    cab.classList.toggle("menu-oculto", !ver);
    if (!ver) {                                           // si el menú móvil estaba abierto, se cierra
      var hamb = cab.querySelector(".hamb");
      cab.classList.remove("abierto-menu");
      if (hamb) hamb.setAttribute("aria-expanded", "false");
    }
  }

  var hastaGiro = 0;                                      // tras girar, el reacomodo del scroll no debe ocultar el menú
  fuente.addEventListener("scroll", function () {
    var y = posicion();
    if (Date.now() < hastaGiro) { ultimo = y; return; }
    if (y <= 8) mostrar(true);
    else if (y - ultimo > 6) mostrar(false);
    else if (ultimo - y > 6) mostrar(true);
    if (Math.abs(y - ultimo) > 6 || y <= 8) ultimo = y;
  }, { passive: true });

  // Al girar el dispositivo (o cambiar el ancho) el menú vuelve a mostrarse, para que el botón no se quede oculto
  var ancho = window.innerWidth;
  function alGirar() {
    if (window.innerWidth === ancho) return;              // en celular la barra del navegador también dispara resize: se ignora
    ancho = window.innerWidth;
    hastaGiro = Date.now() + 700;
    mostrar(true);
    ultimo = posicion();
  }
  window.addEventListener("resize", alGirar);
  window.addEventListener("orientationchange", function () { setTimeout(alGirar, 250); });
})();
