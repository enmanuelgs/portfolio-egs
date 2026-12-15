// Pruebas adversariales sobre dist/ ya construido (npm run build). Verifican el HTML prerenderizado tal como se publica.
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const dist = resolve(import.meta.dirname, '../dist')
// Estas pruebas leen la build: corre `npm run check` (build + pruebas + lint) o `npm run build` antes.
if (!existsSync(resolve(dist, 'index.html'))) throw new Error('Falta dist/: ejecuta npm run build (o npm run check) antes de npm test')
const paginas = [
  { idioma: 'es', file: 'index.html', otro: '/en/', cv: '/CV_Enmanuel_Guerrero.pdf', canonical: 'https://enmanuelguerrero.com/' },
  { idioma: 'en', file: 'en/index.html', otro: '/', cv: '/Resume_Enmanuel_Guerrero.pdf', canonical: 'https://enmanuelguerrero.com/en/' },
] as const

const leer = (f: string) => readFileSync(resolve(dist, f), 'utf8')

describe.each(paginas)('dist $file', ({ idioma, file, otro, cv, canonical }) => {
  const html = leer(file)

  it('lang, canonical y un solo h1 prerenderizados', () => {
    expect(html).toContain(`<html lang="${idioma}">`)
    expect(html).toContain(`<link rel="canonical" href="${canonical}"`)
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(html).not.toContain('<div id="root"></div>')
  })

  it('JSON-LD Person valido, uno solo, en su idioma', () => {
    const bloques = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    expect(bloques).toHaveLength(1)
    const json = JSON.parse(bloques[0][1])
    const person = json['@graph'].find((n: { '@type': string }) => n['@type'] === 'Person')
    expect(person.jobTitle).toBe(idioma === 'es' ? 'Desarrollador full stack' : 'Full stack developer')
    expect(person.email).toBe('mailto:contacto@enmanuelguerrero.com')
  })

  it('ids unicos', () => {
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
    expect(ids.length).toBeGreaterThan(5)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('cada ancla interna #x apunta a un id existente', () => {
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))
    const anclas = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1])
    expect(anclas.length).toBeGreaterThan(5)
    for (const a of anclas) expect(ids.has(a), `ancla #${a}`).toBe(true)
  })

  it('cada recurso local referenciado existe en dist/', () => {
    const refs = [...html.matchAll(/(?:src|href)="(\/[^"#?]*)"/g)].map((m) => m[1])
    for (const r of new Set(refs)) {
      if (r === '/' || r === '/en/') continue
      expect(existsSync(resolve(dist, '.' + r)), `falta ${r}`).toBe(true)
    }
  })

  it('el CV enlazado es el del idioma y el enlace de idioma lleva a la otra portada', () => {
    expect(html).toContain(`href="${cv}"`)
    expect(html).not.toContain(`href="${idioma === 'es' ? '/Resume_Enmanuel_Guerrero.pdf' : '/CV_Enmanuel_Guerrero.pdf'}"`)
    expect(html).toMatch(new RegExp(`class="panel__idioma" href="${otro}"`))
  })

  it('todo enlace externo lleva rel noopener noreferrer', () => {
    const externos = [...html.matchAll(/<a [^>]*href="https?:\/\/[^"]*"[^>]*>/g)].map((m) => m[0])
    expect(externos.length).toBeGreaterThan(5)
    for (const a of externos) expect(a, a).toContain('rel="noopener noreferrer"')
  })

  it('no expone Gmail ni telefono', () => {
    expect(html).not.toMatch(/gmail/i)
    expect(html).not.toMatch(/\b(809|829|849)[-\s.)]?\d{3}[-\s.]?\d{4}\b/)
    expect(html).not.toMatch(/tel:/i)
    expect(html).not.toMatch(/\+?1[-\s]?\(?8[024]9\)?/)
  })

  it('og:image existe como archivo', () => {
    const og = html.match(/property="og:image" content="https:\/\/enmanuelguerrero\.com(\/[^"]+)"/)![1]
    expect(existsSync(resolve(dist, '.' + og))).toBe(true)
    expect(og).toBe(idioma === 'es' ? '/og.png' : '/og-en.png')
  })
})

describe('idioma sin mezcla (cuerpo visible)', () => {
  const cuerpo = (f: string) => leer(f).split('<body>')[1].replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')
  it('/en/ sin palabras espanolas comunes', () => {
    const t = cuerpo('en/index.html')
    for (const w of ['Sobre mí', 'Experiencia', 'Formación', 'Contáctame', 'currículum', 'Descargar', 'Saltar', 'abre otro sitio', 'Diseñado', 'Escríbeme', 'Proyectos', 'Hoy']) {
      expect(t, w).not.toContain(w)
    }
  })
  it('/ sin palabras inglesas comunes (salvo el enlace de idioma)', () => {
    const t = cuerpo('index.html').replace('Read in English', '')
    for (const w of ['Experience', 'Education', 'Contact me', 'Download', 'Skip to', 'opens another', 'Designed and built', 'Present', 'About']) {
      expect(t, w).not.toContain(w)
    }
  })
})

describe('404 y publicacion', () => {
  it('404.html, _headers, robots y sitemap estan en dist y el sitemap lista las dos portadas', () => {
    for (const f of ['404.html', '404.css', '_headers', 'robots.txt', 'sitemap.xml']) expect(existsSync(resolve(dist, f)), f).toBe(true)
    const s = leer('sitemap.xml')
    expect(s).toContain('<loc>https://enmanuelguerrero.com/</loc>')
    expect(s).toContain('<loc>https://enmanuelguerrero.com/en/</loc>')
  })
  it('no queda dist-ssr ni referencias a /src/ en el HTML publicado', () => {
    expect(existsSync(resolve(dist, '../dist-ssr'))).toBe(false)
    for (const f of ['index.html', 'en/index.html']) expect(leer(f)).not.toContain('/src/main.tsx')
  })
  it('CSP no bloquea lo que usa la pagina: sin scripts ni estilos en linea', () => {
    for (const f of ['index.html', 'en/index.html']) {
      const h = leer(f)
      expect(h).not.toMatch(/<style/i)
      expect(h).not.toMatch(/\sstyle="/i)
      expect(h).not.toMatch(/<script(?![^>]*(type="module"|application\/ld\+json))/i)
      expect(h).not.toMatch(/\son(click|load|error)=/i)
    }
  })
})
