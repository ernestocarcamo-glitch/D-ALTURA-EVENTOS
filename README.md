# D'Altura Eventos — sitio web

Sitio estático (HTML + CSS + JS puro, sin frameworks ni build tools) listo para publicarse
en **GitHub Pages**.

## Estructura

```
├── index.html      → todo el contenido y las secciones
├── style.css        → sistema de diseño (colores, tipografía, layout)
├── script.js         → menú móvil, animaciones al hacer scroll, formulario → WhatsApp
└── assets/          → aquí van tus fotos/videos reales (vacío por ahora)
```

## Cómo publicarlo en GitHub Pages (gratis)

1. Crea un repositorio nuevo en GitHub, por ejemplo `daltura-eventos`.
2. Sube estos archivos (`index.html`, `style.css`, `script.js`, carpeta `assets/`) a la raíz del repositorio.
   - Puedes arrastrarlos directamente en la web de GitHub ("Add file → Upload files"), o usar git:
     ```
     git init
     git add .
     git commit -m "Sitio D'Altura Eventos"
     git branch -M main
     git remote add origin https://github.com/TU-USUARIO/daltura-eventos.git
     git push -u origin main
     ```
3. En el repositorio, ve a **Settings → Pages**.
4. En "Source" selecciona la rama `main` y la carpeta `/ (root)`. Guarda.
5. En un par de minutos tu sitio estará publicado en:
   `https://TU-USUARIO.github.io/daltura-eventos/`

### Dominio propio (opcional)
Si luego quieres usar un dominio como `dalturaeventos.com`, en **Settings → Pages → Custom domain**
lo agregas ahí, y en tu proveedor de dominio (donde lo compraste) apuntas un registro CNAME
hacia `TU-USUARIO.github.io`.

## Qué personalizar antes de publicar

- **Fotos reales**: los bloques de la sección "Galería" y el fondo del hero usan gradientes
  en vez de fotos (para que el sitio funcione sin depender de imágenes). Cuando tengas tus
  fotos del lugar (idealmente las de tus tours 360°/drone), colócalas en `/assets` y reemplaza:
  - `.hero-sky` en `style.css` → puedes agregar `background-image: url('assets/hero.jpg');`
  - Cada `.gallery-item` en `index.html` → cámbialo por `<img src="assets/foto1.jpg" alt="...">`
- **WhatsApp**: el número usado es `(503) 7578-6508`. Si D'Altura Eventos usa un número distinto
  al de TurismoRealtor, cámbialo en dos lugares:
  - `index.html` → el enlace `https://wa.me/50375786508`
  - `script.js` → la constante `WHATSAPP_NUMBER`
- **Mapa**: el iframe de Google Maps apunta a "Comasagua, La Libertad". Si quieres la ubicación
  exacta de la finca, reemplaza la URL del `<iframe>` por el enlace "Insertar mapa" de Google Maps
  con las coordenadas precisas (puedes dejarlo aproximado si prefieres no dar la ubicación exacta
  públicamente, y compartir la ubicación exacta solo por WhatsApp).
- **Formulario**: al enviarse, arma un mensaje con los datos y abre WhatsApp con el texto
  precargado (no requiere servidor ni backend — funciona 100% en GitHub Pages). Si más adelante
  quieres que también llegue por correo o se guarde en una base de datos, se puede conectar a un
  servicio como Formspree, o a tu flujo de Slack/Notion existente.

## Notas de diseño

- Tipografías: **Cinzel** (títulos) + **EB Garamond** (texto) + **Inter** (interfaz/botones),
  cargadas desde Google Fonts.
- Paleta: azul noche de altura, oro de atardecer, crudo/lienzo — inspirada en la finca a 1,200 msnm.
- El elemento distintivo es la "línea de ascenso": un gráfico topográfico que aparece en el hero
  y en la sección "El destino", representando la elevación de 1,200 msnm como diferenciador único.
- Totalmente responsive (se adapta a celular) y respeta `prefers-reduced-motion`.
