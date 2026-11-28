/* ============================================================
   IDIOMA (ES / EN)
   - Detecta el idioma del navegador: si es inglés, muestra inglés; si no, español.
   - El selector ES / EN del menú lo cambia a mano y se recuerda.
   - Para agregar un texto: ponle data-i18n="clave" (o data-i18n-alt / data-i18n-aria)
     y agrega la clave en los dos idiomas aquí abajo.
   ============================================================ */
(function () {
  var TEXTOS = {
    es: {
      "nav.home": "INICIO",
      "nav.stock": "CATÁLOGO",
      "nav.customs": "CUSTOMS",
      "menu.abrir": "Abrir menú",
      "menu.idioma": "Idioma",
      "portada.lema": "ARTE TEXTIL",
      "portada.entrar": "INGRESAR",
      "portada.volver": "Ir al inicio",
      "home.carrusel": "Piezas hechas a mano",
      "home.titulo": "JOSE SANCHEZ [DEMONBEAGLE]",
      "home.foto": "El artista sosteniendo un tapete hecho a mano",
      "home.p1": "ARTISTA INDEPENDIENTE DE MEXICALI, BAJA CALIFORNIA. ACTIVO DESDE 2025 BRINDANDO UNA PROPUESTA FRESCA Y UNICA A ESPACIOS ESPECIALES PARA TODO EL MUNDO.",
      "home.p2": "HECHO COMPLETAMENTE A MANO, PULIENDO DETALLES PARA BRINDAR VIDA A CADA PIEZA QUE ES UNICA Y DEJANDO EL CORAZON.",
      "home.p3": "CADA PIEZA CUENTA UNA HISTORIA: NACE DE UNA IDEA, SE TEJE HILO POR HILO Y TERMINA HABITANDO TU ESPACIO COMO UN FRAGMENTO DE ARTE QUE LO CAMBIA PARA SIEMPRE.",
      "home.cta": "ADQUIERE TU PIEZA PERSONALIZADA",
      "obra.0": "Tapete YTEK x DEMONBEAGLE: monstruo amarillo y rojo sobre fondo negro",
      "obra.1": "Tapete de dos fauces con colmillos, en rojo, negro y dorado",
      "obra.2": "Tapete con rostros y flamas, junto a un beagle",
      "obra.3": "Tapete de diablito rojo con corona amarilla",
      "obra.4": "Tapete tribal dorado con tres gemas rosas",
      "obra.5": "Tapete circular naranja con un rostro de bulldog",
      "obra.6": "Tapete de un niño robot, mitad piel y mitad mecanismos",
      "obra.7": "Tapete con un escudo negro y un toro dorado",
      "obra.8": "Tapete negro y blanco con la leyenda Parental Advisory",
      "stock.intro": "Piezas disponibles.",
      "stock.foto": "Descripción de la pieza",
      "stock.ytek": "Saludos cordiales",
      "inq.intro": "TODO EMPIEZA CON UNA IDEA TUYA. ESCRIBEME LA PIEZA QUE IMAGINAS, EL ESPACIO DONDE VIVIRA Y LAS MEDIDAS QUE NECESITAS. YO LA DISEÑO, LA TEJO A MANO Y TE LA ENTREGO LISTA PARA COLGAR O PISAR.",
      "inq.nombre": "NOMBRE",
      "inq.correo": "CORREO",
      "inq.mensaje": "DESCRIBE TU PIEZA",
      "inq.enviar": "ENVIAR",
      "inq.enviando": "ENVIANDO...",
      "inq.popup": "DEMONBEAGLE HA RECIBIDO TU PETICION, GRACIAS POR TU INTERES",
      "inq.cerrar": "CERRAR",
      "inq.imagen": "IMAGEN DE REFERENCIA (OPCIONAL)",
      "inq.agregar": "AGREGAR IMAGEN",
      "inq.limite": "MAXIMO 3 IMAGENES",
      "inq.imgerror": "NO SE PUDO LEER LA IMAGEN. PRUEBA CON OTRA.",
      "inq.quitar": "Quitar imagen",
      "inq.ok": "GRACIAS, TE RESPONDERE PROXIMAMENTE",
      "inq.error": "NO SE PUDO ENVIAR. INTENTA DE NUEVO."
    },
    en: {
      "nav.home": "HOME",
      "nav.stock": "STOCK",
      "nav.customs": "CUSTOMS",
      "menu.abrir": "Open menu",
      "menu.idioma": "Language",
      "portada.lema": "TEXTILE ART",
      "portada.entrar": "ENTER",
      "portada.volver": "Go to home",
      "home.carrusel": "Handmade pieces",
      "home.titulo": "JOSE SANCHEZ [DEMONBEAGLE]",
      "home.foto": "The artist holding a handmade rug",
      "home.p1": "INDEPENDENT ARTIST FROM MEXICALI, BAJA CALIFORNIA. ACTIVE SINCE 2025, OFFERING A FRESH AND UNIQUE TAKE ON SPECIAL SPACES FOR THE WHOLE WORLD.",
      "home.p2": "ENTIRELY HANDMADE, POLISHING EVERY DETAIL TO BRING EACH UNIQUE PIECE TO LIFE, AND PUTTING MY HEART INTO IT.",
      "home.p3": "EVERY PIECE TELLS A STORY: IT STARTS AS AN IDEA, IS WOVEN THREAD BY THREAD AND ENDS UP LIVING IN YOUR SPACE AS A PIECE OF ART THAT CHANGES IT FOREVER.",
      "home.cta": "GET YOUR CUSTOM PIECE",
      "obra.0": "YTEK x DEMONBEAGLE rug: yellow and red monster on a black background",
      "obra.1": "Rug with two fanged jaws, in red, black and gold",
      "obra.2": "Rug with faces and flames, next to a beagle",
      "obra.3": "Rug of a little red devil with a yellow crown",
      "obra.4": "Golden tribal rug with three pink gems",
      "obra.5": "Round orange rug with a bulldog face",
      "obra.6": "Rug of a robot boy, half skin and half machinery",
      "obra.7": "Rug with a black shield and a golden bull",
      "obra.8": "Black and white rug with the words Parental Advisory",
      "stock.intro": "Available pieces.",
      "stock.foto": "Piece description",
      "stock.ytek": "Kind regards",
      "inq.intro": "IT ALL STARTS WITH AN IDEA OF YOURS. TELL ME THE PIECE YOU IMAGINE, THE SPACE IT WILL LIVE IN AND THE SIZE YOU NEED. I DESIGN IT, WEAVE IT BY HAND AND DELIVER IT READY TO HANG OR WALK ON.",
      "inq.nombre": "NAME",
      "inq.correo": "EMAIL",
      "inq.mensaje": "DESCRIBE YOUR PIECE",
      "inq.enviar": "SEND",
      "inq.enviando": "SENDING...",
      "inq.popup": "DEMONBEAGLE HAS RECEIVED YOUR REQUEST, THANK YOU FOR YOUR INTEREST",
      "inq.cerrar": "CLOSE",
      "inq.imagen": "REFERENCE IMAGE (OPTIONAL)",
      "inq.agregar": "ADD IMAGE",
      "inq.limite": "MAX 3 IMAGES",
      "inq.imgerror": "COULD NOT READ THE IMAGE. TRY ANOTHER ONE.",
      "inq.quitar": "Remove image",
      "inq.ok": "THANK YOU, I'LL GET BACK TO YOU SOON.",
      "inq.error": "COULD NOT SEND. PLEASE TRY AGAIN."
    }
  };

  var actual = "es";

  function guardado() {
    try { return localStorage.getItem("idioma"); } catch (_) { return null; }
  }

  function detectar() {
    var g = guardado();
    if (g === "es" || g === "en") return g;
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "es"];
    return String(langs[0]).toLowerCase().indexOf("en") === 0 ? "en" : "es";
  }

  function aplicar(idioma) {
    actual = idioma === "en" ? "en" : "es";
    var t = TEXTOS[actual];
    document.documentElement.lang = actual;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t[el.getAttribute("data-i18n")]; if (v != null) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var v = t[el.getAttribute("data-i18n-alt")]; if (v != null) el.setAttribute("alt", v);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var v = t[el.getAttribute("data-i18n-aria")]; if (v != null) el.setAttribute("aria-label", v);
    });
    document.querySelectorAll("[data-l]").forEach(function (x) {
      x.classList.toggle("on", x.getAttribute("data-l") === actual);
    });
  }

  // Un solo botón: cada toque cambia de idioma
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-cambiar]");
    if (!b) return;
    var nuevo = actual === "es" ? "en" : "es";
    try { localStorage.setItem("idioma", nuevo); } catch (_) {}
    aplicar(nuevo);
  });

  window.idioma = { aplicar: function () { aplicar(actual); }, obtener: function () { return actual; } };
  aplicar(detectar());
})();
