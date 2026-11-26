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

## Formulario
Reemplazar `TU_ID` en `public/inquiries/index.html` por el ID de Formspree.
