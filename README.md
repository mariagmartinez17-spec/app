# Cabañas El Puente

Sitio web de reservas para **Cabañas El Puente**: catálogo de cabañas con galería, filtro por capacidad, calculadora de estancia (con recargo de fin de semana y anticipo) y envío de la solicitud de reserva por WhatsApp.

## Editar el contenido

Todo el contenido está en [`js/config.js`](js/config.js): nombre, número de WhatsApp, ubicación, cabañas (nombre, capacidad, precio, fotos), servicios, políticas y preguntas frecuentes. Los campos marcados `// PENDIENTE` son de ejemplo y deben confirmarse.

Para usar fotos propias, súbelas a `assets/` y pon la ruta en `fotos`, por ejemplo `"assets/roble-1.jpg"`.

## Características

- Responsive (móvil, tablet, escritorio), modo claro/oscuro
- Accesible: navegación con teclado, foco visible, `aria-*`, respeta "reducir movimiento"
- SEO: metadatos, Open Graph y datos estructurados `LodgingBusiness`
- PWA: instalable y con caché sin conexión (service worker)
- Sin dependencias ni paso de compilación: HTML, CSS y JavaScript

## Ejecutar localmente

```
python -m http.server 8000
```

## Despliegue

Sitio estático en Render (ver `render.yaml`). Cada `git push` a `main` vuelve a desplegar.
