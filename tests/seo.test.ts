import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { buildStructuredData, structuredDataJson } from '../src/seo/structuredData'

const raiz = resolve(import.meta.dirname, '..')
const leer = (ruta: string) => readFileSync(resolve(raiz, ruta), 'utf8')

describe('datos estructurados', () => {
  it.each(['es', 'en'] as const)('en %s: una Person con @id fijo, nombre completo y perfiles https', (idioma) => {
    const grafo = buildStructuredData(idioma)['@graph']
    const persona = grafo.find((n) => n['@type'] === 'Person') as Record<string, unknown>
    expect(persona['@id']).toBe('https://enmanuelguerrero.com/#persona')
    expect(persona.alternateName).toBe('Enmanuel Guerrero Santana')
    expect(persona.jobTitle).toBe(idioma === 'es' ? 'Desarrollador full stack' : 'Full stack developer')
    expect(persona.email).toBe('mailto:contacto@enmanuelguerrero.com')
    for (const url of persona.sameAs as string[]) expect(url).toMatch(/^https:\/\//)
    const perfil = grafo.find((n) => n['@type'] === 'ProfilePage') as Record<string, unknown>
    expect(perfil.url).toBe(idioma === 'es' ? 'https://enmanuelguerrero.com/' : 'https://enmanuelguerrero.com/en/')
  })

  it('el JSON no trae "<" crudo (no puede cerrar el <script>) y se lee de vuelta igual', () => {
    const json = structuredDataJson('es')
    expect(json).not.toContain('<')
    expect(JSON.parse(json)).toEqual(buildStructuredData('es'))
  })

  it('no expone Gmail ni telefono', () => {
    expect(structuredDataJson('es') + structuredDataJson('en')).not.toMatch(/gmail|telephone/i)
  })
})

describe('cabeceras HTML de cada idioma', () => {
  it.each([
    ['index.html', 'es', 'https://enmanuelguerrero.com/', '/og.png'],
    ['en/index.html', 'en', 'https://enmanuelguerrero.com/en/', '/og-en.png'],
  ])('%s: idioma, canonical, hreflang e imagen para compartir', (archivo, lang, canonica, og) => {
    const html = leer(archivo)
    expect(html).toContain(`<html lang="${lang}">`)
    expect(html).toContain(`<link rel="canonical" href="${canonica}" />`)
    expect(html).toContain('hreflang="es" href="https://enmanuelguerrero.com/"')
    expect(html).toContain('hreflang="en" href="https://enmanuelguerrero.com/en/"')
    expect(html).toContain('hreflang="x-default"')
    expect(html).toContain(`content="https://enmanuelguerrero.com${og}"`)
    expect(existsSync(resolve(raiz, 'public', og.slice(1)))).toBe(true)
    expect(html).toMatch(/<title>Enmanuel Guerrero \|/)
    const descripcion = html.match(/name="description" content="([^"]+)"/)![1]
    expect(descripcion.length).toBeGreaterThan(110)
    expect(descripcion.length).toBeLessThanOrEqual(170)
    expect(html).toContain('<div id="root"></div>')
  })

  it('sitemap y robots apuntan al dominio y listan las dos portadas', () => {
    const sitemap = leer('public/sitemap.xml')
    expect(sitemap).toContain('<loc>https://enmanuelguerrero.com/</loc>')
    expect(sitemap).toContain('<loc>https://enmanuelguerrero.com/en/</loc>')
    expect(leer('public/robots.txt')).toContain('Sitemap: https://enmanuelguerrero.com/sitemap.xml')
  })

  it('la pagina 404 no se indexa y lleva a las dos portadas', () => {
    const html = leer('public/404.html')
    expect(html).toContain('<meta name="robots" content="noindex" />')
    expect(html).toContain('href="/"')
    expect(html).toContain('href="/en/"')
  })
})

describe('cabeceras de seguridad (public/_headers)', () => {
  const headers = leer('public/_headers')
  const csp = headers.match(/Content-Security-Policy: (.*)/)![1]

  it('CSP estricta: todo del propio sitio, sin inline ni eval, sin marcos', () => {
    expect(csp).toContain("default-src 'none'")
    expect(csp).toContain("script-src 'self'")
    expect(csp).toContain("style-src 'self'")
    expect(csp).toContain("frame-ancestors 'none'")
    expect(csp).toContain("base-uri 'none'")
    expect(csp).not.toMatch(/unsafe-inline|unsafe-eval|\*/)
  })

  it('HSTS, nosniff y X-Frame-Options en todas las rutas', () => {
    expect(headers).toContain('Strict-Transport-Security: max-age=31536000')
    expect(headers).toContain('X-Content-Type-Options: nosniff')
    expect(headers).toContain('X-Frame-Options: DENY')
  })

  it('el HTML no lleva estilos ni scripts en linea que la CSP bloquearia', () => {
    for (const archivo of ['index.html', 'en/index.html', 'public/404.html']) {
      const html = leer(archivo)
      expect(html).not.toMatch(/style="/)
      expect(html).not.toMatch(/<style/)
      expect(html.match(/<script(?![^>]*\bsrc=)[^>]*>/g) ?? []).toEqual([])
    }
  })
})

describe('coherencia con lo visible', () => {
  it('el nombre completo del JSON-LD tambien se lee en la pagina, en los dos idiomas', async () => {
    const { sobre } = await import('../src/content/sobre')
    for (const idioma of ['es', 'en'] as const) expect(JSON.stringify(sobre[idioma].parrafos)).toContain('Enmanuel Guerrero Santana')
  })

  it('el sitemap y ProfilePage.dateModified llevan la misma fecha', async () => {
    const { ACTUALIZADO } = await import('../src/seo/structuredData')
    expect(leer('public/sitemap.xml')).toContain(`<lastmod>${ACTUALIZADO}</lastmod>`)
    // Search Console marca como no valida una fecha sin hora ni zona.
    const perfil = buildStructuredData('es')['@graph'].find((n) => n['@type'] === 'ProfilePage') as { dateModified: string }
    expect(perfil.dateModified).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/)
    expect(perfil.dateModified.startsWith(ACTUALIZADO)).toBe(true)
  })

  it('la foto grande existe, es la imagen de la persona y de la pagina, y va en el sitemap', async () => {
    const { FOTO } = await import('../src/seo/structuredData')
    expect(existsSync(resolve(raiz, `public${FOTO.src}`))).toBe(true)
    const grafo = buildStructuredData('es')['@graph']
    const persona = grafo.find((n) => n['@type'] === 'Person') as { image: { '@id': string; url: string; width: number } }
    const perfil = grafo.find((n) => n['@type'] === 'ProfilePage') as { primaryImageOfPage: { '@id': string } }
    expect(persona.image.url).toBe(`https://enmanuelguerrero.com${FOTO.src}`)
    expect(persona.image.width).toBeGreaterThanOrEqual(1200)
    expect(perfil.primaryImageOfPage['@id']).toBe(persona.image['@id'])
    expect(leer('public/sitemap.xml')).toContain(`<image:loc>https://enmanuelguerrero.com${FOTO.src}</image:loc>`)
  })

  it('hay /favicon.ico (Google lo pide cuando no lee los <link rel="icon">)', () => {
    expect(existsSync(resolve(raiz, 'public/favicon.ico'))).toBe(true)
  })
})

describe('analitica de Cloudflare en la CSP', () => {
  const csp = readFileSync(resolve(raiz, 'public/_headers'), 'utf8').match(/Content-Security-Policy: (.*)/)![1]
  const directiva = (nombre: string) => csp.split(';').map((d) => d.trim()).find((d) => d.startsWith(`${nombre} `))!

  it('permite solo el script y el envio de datos de Web Analytics, nada mas de terceros', () => {
    // Solo el archivo del script (Cloudflare lo sirve como /beacon.min.js/<version>), no todo el dominio.
    expect(directiva('script-src')).toBe("script-src 'self' https://static.cloudflareinsights.com/beacon.min.js https://static.cloudflareinsights.com/beacon.min.js/")
    expect(directiva('connect-src')).toBe("connect-src 'self' https://cloudflareinsights.com")
    for (const nombre of ['style-src', 'img-src', 'font-src', 'frame-ancestors']) expect(directiva(nombre)).not.toMatch(/https?:/)
  })
})
