# demonbeagle

Sitio estático. Todo lo que se publica vive en `public/`.

```
public/
├── index.html        → /
├── info/             → /info/
├── stock/            → /stock/
├── inquiries/        → /inquiries/
├── css/style.css
├── js/main.js
└── img/
```

## Cloudflare
- Conectar este repositorio desde Workers & Pages.
- Sin comando de build. El directorio de assets es `public` (ya definido en `wrangler.jsonc`).

## Formulario (CUSTOMS)
El formulario envía a `/api/customs`, que atiende el Worker `src/worker.js`.
El Worker manda el correo con Cloudflare Email Service.
Configuración en `wrangler.jsonc`: `DESTINO` (correo verificado en Email Routing) y `REMITENTE` (@demonbeagle.com).
