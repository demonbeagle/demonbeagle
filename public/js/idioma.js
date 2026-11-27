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
      "portada.volver": "Volver a la portada",
      "home.carrusel": "Piezas hechas a mano",
      "home.titulo": "SOBRE EL ARTISTA",
      "home.foto": "El artista sosteniendo un tapete hecho a mano",
      "home.p1": "Artista independiente de Mexicali, Baja California. Desde hace dos años convierte dibujos salidos de pesadillas, tatuajes y cultura de barrio en tapetes hechos completamente a mano, uno por uno, hilo por hilo.",
      "home.p2": "Aquí no hay fábricas ni atajos: cada pieza nace de un boceto, se teje con paciencia y termina en tu piso, en tu pared o donde tu cuarto lo pida. Hecho a mano, hecho en Mexicali, hecho con muy mala idea.",
      "home.p3": "Ah, y sí: también está bien guapo.",
      "home.cta": "¿QUIERES UNA PIEZA PROPIA? ESCRÍBEME →",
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
      "inq.intro": "Cuéntame qué pieza buscas, con medidas aproximadas, y te respondo con una cotización.",
      "inq.nombre": "Nombre",
      "inq.correo": "Correo",
      "inq.mensaje": "Mensaje",
      "inq.enviar": "Enviar"
    },
    en: {
      "nav.home": "HOME",
      "nav.stock": "STOCK",
      "nav.customs": "CUSTOMS",
      "menu.abrir": "Open menu",
      "menu.idioma": "Language",
      "portada.lema": "TEXTILE ART",
      "portada.entrar": "ENTER",
      "portada.volver": "Back to the cover",
      "home.carrusel": "Handmade pieces",
      "home.titulo": "ABOUT THE ARTIST",
      "home.foto": "The artist holding a handmade rug",
      "home.p1": "Independent artist based in Mexicali, Baja California. For the past two years, drawings born from nightmares, tattoos and neighborhood culture have been turned into rugs made entirely by hand, one by one, thread by thread.",
      "home.p2": "No factories, no shortcuts: every piece starts as a sketch, is woven with patience, and ends up on your floor, your wall, or wherever your room demands. Handmade, made in Mexicali, made with very bad intentions.",
      "home.p3": "Oh, and yes: also pretty good-looking.",
      "home.cta": "WANT A PIECE OF YOUR OWN? WRITE ME →",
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
      "inq.intro": "Tell me which piece you're after, with approximate dimensions, and I'll get back to you with a quote.",
      "inq.nombre": "Name",
      "inq.correo": "Email",
      "inq.mensaje": "Message",
      "inq.enviar": "Send"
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
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === actual ? "true" : "false");
    });
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-lang]");
    if (!b) return;
    var nuevo = b.getAttribute("data-lang");
    try { localStorage.setItem("idioma", nuevo); } catch (_) {}
    aplicar(nuevo);
  });

  window.idioma = { aplicar: function () { aplicar(actual); }, obtener: function () { return actual; } };
  aplicar(detectar());
})();
