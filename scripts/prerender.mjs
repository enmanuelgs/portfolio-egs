// Prerenderizado: toma el HTML de cada pagina (build SSR en dist-ssr) y lo escribe dentro de su index.html en dist/,
// junto con los datos estructurados. Asi buscadores y vistas previas ven el contenido sin ejecutar JavaScript.
import { access, readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const serverEntry = resolve(root, 'dist-ssr/entry-server.js')
const placeholder = '<div id="root"></div>'

// Las dos paginas son obligatorias: si una falta, el build falla en vez de publicar una URL que daria 404.
const pages = [
  { file: 'dist/index.html', idioma: 'es' },
  { file: 'dist/en/index.html', idioma: 'en' },
]

const server = await import(pathToFileURL(serverEntry).href)
const done = []

for (const page of pages) {
  const indexPath = resolve(root, page.file)
  const exists = await access(indexPath).then(() => true, () => false)
  if (!exists) throw new Error(`No se encontro ${page.file}: la pagina es obligatoria`)

  const { html, structuredData } = server.render(page.idioma)
  const template = await readFile(indexPath, 'utf8')
  if (!template.includes(placeholder)) throw new Error(`No se encontro ${placeholder} en ${page.file}`)
  if (!html.includes('<h1')) throw new Error(`El prerenderizado no produjo la pagina (falta el h1) en ${page.file}`)
  if (!template.includes('</head>')) throw new Error(`No se encontro </head> en ${page.file}: no se puede insertar el JSON-LD`)

  let result = template.replace(placeholder, () => `<div id="root">${html}</div>`)
  if (structuredData !== undefined) {
    // Defensa en profundidad: aunque el modulo SSR no escape, el JSON se valida y se vuelve a escapar "<" aqui.
    const safeJson = JSON.stringify(JSON.parse(structuredData)).replaceAll('<', '\\u003c')
    result = result.replace('</head>', () => `    <script type="application/ld+json">${safeJson}</script>\n  </head>`)
  }

  await writeFile(indexPath, result)
  done.push(`${page.file} (${html.length} caracteres)`)
}

await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`Prerenderizado listo: ${done.join(', ')}`)
