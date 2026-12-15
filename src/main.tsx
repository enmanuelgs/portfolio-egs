import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-600.css'
import '@fontsource/poppins/latin-700.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/site.css'
import App from './App.tsx'
import { IdiomaContext, idiomaDelDocumento } from './i18n/idioma'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <IdiomaContext.Provider value={idiomaDelDocumento(document)}>
      <App />
    </IdiomaContext.Provider>
  </StrictMode>
)

// En produccion el HTML llega prerenderizado (scripts/prerender.mjs): se hidrata. En desarrollo no hay HTML previo.
if (container.innerHTML.trim() !== '') hydrateRoot(container, app)
else createRoot(container).render(app)
