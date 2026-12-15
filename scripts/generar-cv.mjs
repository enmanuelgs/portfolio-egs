// Genera public/CV_Enmanuel_Guerrero.pdf y public/Resume_Enmanuel_Guerrero.pdf desde cv/cv-es.html y cv/cv-en.html.
// PDF con texto real y etiquetado (lo leen los ATS y los buscadores), tamano Letter, maximo 2 paginas.
// Uso: npx -y -p playwright-core node scripts/generar-cv.mjs   (usa el Microsoft Edge instalado; no descarga navegadores)
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'

const raiz = resolve(import.meta.dirname, '..')
const navegador = await chromium.launch({ channel: 'msedge' })
const pagina = await navegador.newPage()

for (const [fuente, destino] of [
  ['cv/cv-es.html', 'public/CV_Enmanuel_Guerrero.pdf'],
  ['cv/cv-en.html', 'public/Resume_Enmanuel_Guerrero.pdf'],
]) {
  await pagina.goto(pathToFileURL(resolve(raiz, fuente)).href)
  await pagina.pdf({ path: resolve(raiz, destino), format: 'Letter', printBackground: true, tagged: true, preferCSSPageSize: true })
  const paginas = (readFileSync(resolve(raiz, destino), 'latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length
  if (paginas > 2) throw new Error(`${destino} tiene ${paginas} paginas: la regla es de 2 como maximo`)
  console.log(`${destino}: ${paginas} paginas`)
}

await navegador.close()
