import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { curriculum, site } from '../src/config/site'
import { contacto } from '../src/content/contacto'
import { experiencia } from '../src/content/experiencia'
import { formacion } from '../src/content/formacion'
import { panel } from '../src/content/panel'
import { proyectos } from '../src/content/proyectos'
import { SECCIONES } from '../src/content/secciones'
import { sobre } from '../src/content/sobre'

const publico = (ruta: string) => resolve(import.meta.dirname, '../public', ruta.replace(/^\//, ''))
const todo = { panel, sobre, experiencia, proyectos, formacion, contacto }

describe('contenido', () => {
  it('cada archivo de imagen y de curriculum que se enlaza existe en public/', () => {
    const rutas = [
      ...proyectos.es.destacados.map((p) => p.imagen.src),
      ...experiencia.es.puestos.flatMap((p) => (p.logo ? [p.logo.src] : [])),
      curriculum.es,
      curriculum.en,
      '/img/logo.svg',
      '/img/enmanuel-guerrero.webp',
    ]
    for (const ruta of rutas) expect(existsSync(publico(ruta)), ruta).toBe(true)
  })

  it('ingles y espanol tienen la misma cantidad de puestos, proyectos, titulos y cursos', () => {
    expect(experiencia.en.puestos).toHaveLength(experiencia.es.puestos.length)
    expect(proyectos.en.destacados).toHaveLength(proyectos.es.destacados.length)
    expect(proyectos.en.otros).toHaveLength(proyectos.es.otros.length)
    expect(formacion.en.titulos).toHaveLength(formacion.es.titulos.length)
    expect(formacion.en.cursos).toHaveLength(formacion.es.cursos.length)
    expect(sobre.en.parrafos).toHaveLength(sobre.es.parrafos.length)
  })

  it('las mismas imagenes y enlaces en los dos idiomas (solo cambia el texto)', () => {
    expect(proyectos.en.destacados.map((p) => p.imagen.src)).toEqual(proyectos.es.destacados.map((p) => p.imagen.src))
    expect(proyectos.en.destacados.map((p) => p.enlaces.map((e) => e.href))).toEqual(
      proyectos.es.destacados.map((p) => p.enlaces.map((e) => e.href)),
    )
    expect(proyectos.en.otros.map((o) => o.href)).toEqual(proyectos.es.otros.map((o) => o.href))
  })

  it('el menu tiene un texto por seccion en cada idioma', () => {
    for (const idioma of ['es', 'en'] as const) {
      for (const id of SECCIONES) expect(panel[idioma].menu[id]).toBeTruthy()
    }
  })

  it('ningun texto ni enlace expone un Gmail, un telefono o WhatsApp', () => {
    const texto = JSON.stringify({ todo, site })
    expect(texto).not.toMatch(/gmail|hotmail|tel:|wa\.me|whatsapp|\+1\s?8[024]9/i)
    expect(site.email).toBe('contacto@enmanuelguerrero.com')
  })

  it('las siglas se escriben completas la primera vez (ITLA y MINERD en "Sobre mi")', () => {
    const parrafos = JSON.stringify(sobre.es.parrafos)
    expect(parrafos).toContain('Instituto Tecnológico de Las Américas (ITLA)')
    expect(parrafos).toContain('Ministerio de Educación de la República Dominicana (MINERD)')
  })

  it('todos los enlaces externos del contenido son https', () => {
    const hrefs = JSON.stringify(todo).match(/"href":"[^"]+"/g) ?? []
    expect(hrefs.length).toBeGreaterThan(0)
    for (const h of hrefs) expect(h).toMatch(/"href":"https:\/\//)
  })

  it('el CSS de los componentes usa tokens: ningun color suelto fuera de tokens.css', () => {
    const css = readFileSync(resolve(import.meta.dirname, '../src/styles/site.css'), 'utf8')
    expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}\b|rgb\(|hsl\(/)
  })
})
