# Portfolio · Estanislao Torres Campi

En línea: https://estanislaotorres.vercel.app (inglés: https://estanislaotorres.vercel.app/en/)

Sitio estático (HTML + CSS + JS, sin build).

```
index.html   contenido en español (/)
en/index.html  versión en inglés (/en/)
styles.css   estilos
script.js    menú móvil y navegación activa
favicon.svg  ícono
DESIGN.md    sistema visual (colores, tipografía, reglas)
```

## Ver en local
Abrí `index.html` con doble clic en el navegador.

## Publicar en Vercel
1. Subí esta carpeta a un repositorio de GitHub (por ejemplo `torrescampi/porfolio`).
2. En vercel.com → **Add New → Project** → importá el repositorio.
3. Framework Preset: **Other**. Sin build command. Output directory: `./`.
4. **Deploy**. Después, en *Settings → Domains*, podés conectar tu dominio.

## Publicar en Netlify
- Rápido: en app.netlify.com → **Add new site → Deploy manually** y arrastrá la carpeta.
- Con GitHub: **Import from Git** → elegí el repositorio. Build command vacío, publish directory `.`.
