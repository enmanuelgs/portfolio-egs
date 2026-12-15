import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { IdiomaContext, type Idioma } from './i18n/idioma'
import { structuredDataJson } from './seo/structuredData'

interface RenderedPage {
  html: string
  /** JSON-LD de la pagina (ficha Person). */
  structuredData: string
}

/** Punto de entrada del prerenderizado: scripts/prerender.mjs lo usa al construir para dejar el HTML ya armado. */
export function render(idioma: Idioma = 'es'): RenderedPage {
  return {
    html: renderToString(
      <StrictMode>
        <IdiomaContext.Provider value={idioma}>
          <App />
        </IdiomaContext.Provider>
      </StrictMode>,
    ),
    structuredData: structuredDataJson(idioma),
  }
}
