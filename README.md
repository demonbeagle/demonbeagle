# demonbeagle

Sitio estático. Todo lo que se publica vive en `public/`.

```
public/
├── index.html        → /            (portada con video + inicio)
├── stock/            → /stock/      (catálogo)
├── design/           → /design/     (página para diseñadores y arquitectos)
├── faq/              → /faq/
├── inquiries/        → /inquiries/  (CONTACTO / INQUIRIES)
├── 404.html          → cualquier ruta que no exista
├── css/              style.css · menu.css · nube.css
├── js/               idioma.js (ES/EN) · menu.js · main.js · ficha.js · paseo.js · nube.js · customs.js · destello.js · proceso.js
├── img/ · fonts/ · video/
└── robots.txt · sitemap.xml
```

## Cloudflare
- Conectar este repositorio desde Workers & Pages.
- Sin comando de build. El directorio de assets es `public` (ya definido en `wrangler.jsonc`).

## Textos ES/EN
Todo texto visible va en `js/idioma.js` (bloques `es` y `en`) y se enlaza con `data-i18n`, `data-i18n-alt`, `data-i18n-aria` o `data-i18n-content`.

## Formulario (CONTACTO / INQUIRIES)
El formulario envía a `/api/customs`, que atiende el Worker `src/worker.js`.
El Worker manda el correo con Cloudflare Email Service.
Configuración en `wrangler.jsonc`: `DESTINO` (correo verificado en Email Routing) y `REMITENTE` (@demonbeagle.com).
