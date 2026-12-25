# Regalos de Navidad

Sitio estático, mobile-first y sin backend para compartir un regalo personalizado mediante una URL como:

`https://tu-usuario.github.io/Regalos-Navidad/?gift=mama`

## Estructura

```text
├── index.html
├── css/styles.css
├── js/app.js
├── js/gifts.js
├── assets/photos/
├── assets/restaurants/
├── README.md
└── .gitignore
```

## Personalizar

1. Abre `js/gifts.js`.
2. Duplica o edita un registro (`mama`, `papa`, etc.).
3. Cambia nombre, mensajes, experiencias, actividades, restaurantes y rutas de fotos.
4. Coloca tus imágenes optimizadas dentro de `assets/photos/` y `assets/restaurants/`.
5. Comparte una URL por persona: `?gift=mama`.

Cada familiar puede tener cuatro experiencias configurables en `experiences`: **Día de compras**, **Salida a comer**, **Día de aventura** y **Experiencia completa**. Las actividades del día de aventura se definen en `adventures`. La experiencia completa muestra claramente que el cupón de `$1,000 MXN` es solo para compras; la comida y la actividad son gastos adicionales patrocinados.

La propiedad `letter` controla la carta personalizada (`greeting`, `message` y `memories`). La ruleta utiliza los restaurantes definidos para cada familiar y guarda su última elección. La aceptación del regalo, las selecciones y la carta abierta se guardan únicamente en `localStorage`.

Las fotos de ejemplo son SVG locales para que el proyecto funcione inmediatamente y cargue rápido. Puedes reemplazarlas por `.jpg`, `.webp` o `.png` sin cambiar la plantilla.

## Ejecutar localmente

Como el sitio usa solo archivos estáticos, puedes abrir `index.html` directamente. Para evitar restricciones del navegador al probar rutas locales, usa cualquier servidor estático, por ejemplo:

```bash
python3 -m http.server 8000
```

Después visita `http://localhost:8000/?gift=mama`.

## Publicar en GitHub Pages

1. Sube estos archivos a la rama `main` del repositorio.
2. En GitHub abre **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**.
4. Selecciona `main` y la carpeta `/ (root)`.
5. Guarda y espera la URL publicada.

No hay autenticación, pagos ni datos sensibles. La selección del restaurante solo se guarda localmente en el navegador del visitante.
