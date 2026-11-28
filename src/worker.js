/*
 * Worker de demonbeagle.
 * Solo se ejecuta para /api/* (ver "run_worker_first" en wrangler.jsonc);
 * el resto del sitio lo sirve Cloudflare directo desde public/.
 *
 * POST /api/customs  →  envía el formulario de CUSTOMS por correo a env.DESTINO
 */

const JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };

function responder(datos, status) {
  return new Response(JSON.stringify(datos), { status: status || 200, headers: JSON_HEADERS });
}

function limpiarLinea(texto, max) {
  // Quita saltos de línea y caracteres de control (evita inyección en encabezados)
  return String(texto || "").replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);
}

function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function aBytes(b64) {
  const binario = atob(b64);
  const bytes = new Uint8Array(binario.length);
  for (let i = 0; i < binario.length; i++) bytes[i] = binario.charCodeAt(i);
  return bytes;
}

async function customs(request, env) {
  if (request.method !== "POST") return responder({ ok: false, error: "metodo" }, 405);

  // Solo se acepta si viene desde el propio sitio
  const origen = request.headers.get("origin");
  if (origen) {
    let host = "";
    try { host = new URL(origen).host; } catch (_) {}
    if (host !== new URL(request.url).host) return responder({ ok: false, error: "origen" }, 403);
  }

  let datos;
  try { datos = await request.json(); } catch (_) { return responder({ ok: false, error: "formato" }, 400); }
  if (!datos || typeof datos !== "object") return responder({ ok: false, error: "formato" }, 400);

  // Campo trampa para bots: si viene lleno, se finge éxito y no se envía nada
  if (datos.web) return responder({ ok: true });

  const nombre = limpiarLinea(datos.nombre, 100);
  const correo = limpiarLinea(datos.correo, 200);
  const mensaje = String(datos.mensaje || "").replace(/\r\n/g, "\n").trim().slice(0, 5000);
  const idioma = datos.idioma === "en" ? "en" : "es";

  const correoValido = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(correo);
  if (!nombre || !correoValido || !mensaje) return responder({ ok: false, error: "datos" }, 400);

  // Imágenes de referencia (JPEG en base64, hasta 3, ~5 MB cada una)
  const MAX_IMAGENES = 3;
  const MAX_CARACTERES = 7000000;
  const recibidas = Array.isArray(datos.imagenes) ? datos.imagenes.slice(0, MAX_IMAGENES) : [];
  const adjuntos = [];
  for (const b64 of recibidas) {
    const ok = typeof b64 === "string" && b64.length > 100 && b64.length <= MAX_CARACTERES &&
      b64.indexOf("/9j/") === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(b64);
    if (!ok) return responder({ ok: false, error: "imagen" }, 400);
    adjuntos.push({
      content: aBytes(b64),   // bytes reales de la imagen (no texto)
      filename: "referencia-" + (adjuntos.length + 1) + ".jpg",
      type: "image/jpeg",
      disposition: "attachment",
    });
  }

  const texto =
    "Nueva solicitud de CUSTOMS\n\n" +
    "Nombre: " + nombre + "\n" +
    "Correo: " + correo + "\n" +
    "Idioma del sitio: " + idioma.toUpperCase() + "\n" +
    "Imagenes de referencia adjuntas: " + adjuntos.length + "\n\n" +
    "Pieza:\n" + mensaje + "\n";

  const html =
    "<h2>Nueva solicitud de CUSTOMS</h2>" +
    "<p><strong>Nombre:</strong> " + escaparHtml(nombre) + "<br>" +
    "<strong>Correo:</strong> " + escaparHtml(correo) + "<br>" +
    "<strong>Idioma del sitio:</strong> " + idioma.toUpperCase() + "<br>" +
    "<strong>Imagenes de referencia adjuntas:</strong> " + adjuntos.length + "</p>" +
    "<p><strong>Pieza:</strong></p>" +
    "<p>" + escaparHtml(mensaje).replace(/\n/g, "<br>") + "</p>";

  const mensajeCorreo = {
    to: env.DESTINO,
    from: env.REMITENTE,
    replyTo: correo,
    subject: "CUSTOMS · " + nombre,
    text: texto,
    html: html,
  };
  if (adjuntos.length) mensajeCorreo.attachments = adjuntos;

  try {
    await env.EMAIL.send(mensajeCorreo);
    return responder({ ok: true });
  } catch (error) {
    console.error("Error al enviar CUSTOMS:", error && error.code, error && error.message);
    return responder({ ok: false, error: "envio" }, 500);
  }
}

export default {
  async fetch(request, env) {
    const ruta = new URL(request.url).pathname;
    if (ruta === "/api/customs") return customs(request, env);
    if (ruta.indexOf("/api/") === 0) return responder({ ok: false, error: "no-encontrado" }, 404);
    return env.ASSETS.fetch(request);
  },
};
