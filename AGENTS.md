# AGENTS.md

Guía para agentes de IA que trabajan en este proyecto.

## Proyecto
Sitio web de **GM Motos** (taller de motos). Repo: https://github.com/wielstudio/gmmotostaller

## Stack
- **Frontend** (`client/`): React 19 + Vite 6, HTML/CSS/JS.
- **Backend** (`server/`): Node.js + Express (ES modules), `cors`, `dotenv`. Variables en `server/.env` (ver `server/.env.example`).
- **Deploy**: GitHub Pages vía `.github/workflows/deploy.yml`. Se dispara en cada push a `main` y publica solo `client/dist` (el backend no se despliega).

## Estructura
- `client/src/App.jsx`: página principal.
- `client/src/components/`: componentes (p. ej. `FloatingWidgets.jsx`).
- `client/src/data/siteData.js`: contenido del sitio (textos, datos de contacto, etc.).
- `client/public/`: assets estáticos.
- `server/src/index.js`: API Express (puerto 3001).

## Comandos (desde la raíz)
- `npm install` en la raíz, en `client/` y en `server/`.
- `npm run dev`: server (http://localhost:3001) + client (http://localhost:5173) a la vez.
- `npm run dev:client` / `npm run dev:server`: cada uno por separado.
- `npm run build`: build del frontend en `client/dist`.

## Convenciones
- Vite usa `base: './'` (rutas relativas, necesarias para GitHub Pages). No cambiarlo.
- En desarrollo, `/api` se redirige por proxy a `localhost:3001`. En producción (Pages) no hay backend: el sitio tiene que funcionar sin la API.
- Editar el contenido en `siteData.js` en lugar de hardcodearlo en los componentes.
- Prioridad mobile: el sitio está optimizado para celular.
- Un push a `main` despliega a producción.
