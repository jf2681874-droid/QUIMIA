# QUIMIA — Laboratorio Químico Digital

Aplicación web estática (React + Vite + Three.js). No usa servidor, base de datos, cuentas de usuario
ni servicios de inteligencia artificial. Todo se ejecuta en el navegador.

## Ejecutar en tu computadora

Requisito: Node.js 18 o superior (https://nodejs.org).

```bash
npm install
npm run dev        # abre http://localhost:5173
```

Para comprobar la versión final compilada:

```bash
npm run build      # genera la carpeta "dist"
npm run preview    # sirve "dist" en local
```

## Publicar gratis en Cloudflare Pages

### Opción A — subir la carpeta (la más sencilla)
1. Ejecuta `npm install` y luego `npm run build` en tu computadora.
2. Crea una cuenta gratuita en https://dash.cloudflare.com (no pide tarjeta).
3. Ve a **Workers & Pages → Create → Pages → Upload assets**.
4. Nombre del proyecto: `quimia` (si está ocupado, prueba otro; tu dirección será `nombre.pages.dev`).
5. Arrastra la carpeta **`dist`** completa y pulsa **Deploy**.

### Opción B — desde GitHub (se actualiza solo en cada cambio)
1. Sube este proyecto a un repositorio de GitHub.
2. En Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** y elige el repositorio.
3. Configuración de compilación:
   - Framework preset: **Vite** (o ninguno)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Variable de entorno recomendada: `NODE_VERSION` = `22`
4. Pulsa **Save and Deploy**.

### Recarga de páginas (rutas)
`public/_redirects` envía cualquier ruta a `index.html`, así que `/explora`, `/retos`, etc.
funcionan al recargar o al abrir un enlace directo.
