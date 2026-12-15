# enmanuelguerrero.com

Portafolio profesional de Enmanuel Guerrero, desarrollador full stack.

- React 19 + Vite + TypeScript. Cada portada (`/` y `/en/`) se prerenderiza a HTML en la build (`scripts/prerender.mjs`).
- Textos en `src/content/` (español e inglés con la misma forma, comprobada por TypeScript).
- Colores solo en `src/styles/tokens.css`.
- Se publica en Cloudflare Workers (recursos estáticos) con `wrangler.jsonc`; las cabeceras de seguridad están en `public/_headers`.
- Curriculum: la fuente es `cv/cv-es.html` y `cv/cv-en.html`; los PDF de `public/` se generan con `scripts/generar-cv.mjs` (texto real para ATS, 2 paginas).
- `vercel.json` solo redirige la dirección vieja (egsportafolio.vercel.app) al dominio nuevo.

```bash
npm ci
npm run dev      # desarrollo
npm test         # pruebas (Vitest)
npm run lint     # oxlint
npm run build    # dist/ listo para publicar
npx wrangler deploy
```
