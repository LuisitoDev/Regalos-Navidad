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
3. Cambia nombre, mensajes, `surpriseMessage`, experiencias, restaurantes y rutas de fotos.
4. Las galerías usan carpetas por relación: `assets/photos/mom/`, `dad/`, `brother/` y `sister/`. Actualiza `photos` en `gifts.js` si cambias los nombres de archivo; puedes ajustar el recorte de una foto con `objectPosition` (por ejemplo, `"center top"`).
5. Comparte una URL por persona: `?gift=mama`, `?gift=papa`, `?gift=brother` o `?gift=sister`.

Las listas compartidas `sharedExperiences` y `sharedRestaurants` aplican a todos los destinatarios para mantener las mismas opciones. La tarjeta de aventura propone planes como cine, estadio, boliche o un paseo, sin pedir elegir una actividad específica. Al final de las tarjetas se revela también una salida a comer juntos.

El monto del vale se configura en `voucherAmount` por destinatario: `$1,500 MXN` para mamá y papá, y `$1,000 MXN` para hermano y hermana.

La propiedad `letter` controla la carta personalizada (`greeting`, `message` y `memories`). El botón **“Sorpréndeme”** elige al azar entre los restaurantes definidos para cada familiar. La aceptación del regalo y las selecciones se guardan únicamente en `localStorage`.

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
