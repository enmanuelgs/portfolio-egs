import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../src/App'
import { SECCIONES } from '../src/content/secciones'
import { IdiomaContext, type Idioma } from '../src/i18n/idioma'

function pagina(idioma: Idioma = 'es') {
  return render(
    <IdiomaContext.Provider value={idioma}>
      <App />
    </IdiomaContext.Provider>,
  )
}

describe('estructura de la portada (caja negra)', () => {
  it('las secciones salen en el orden del menu, cada una con su titulo h2', () => {
    const { container } = pagina()
    const ids = [...container.querySelectorAll('main section')].map((s) => s.id)
    expect(ids).toEqual([...SECCIONES])
    for (const id of SECCIONES) {
      const seccion = container.querySelector(`#${id}`)!
      expect(seccion.querySelector('h2')).not.toBeNull()
      expect(seccion.getAttribute('aria-labelledby')).toBe(seccion.querySelector('h2')!.id)
    }
  })

  it('el menu enlaza a cada seccion y marca la primera antes de bajar', () => {
    pagina()
    const menu = screen.getByRole('navigation', { name: 'Secciones' })
    const enlaces = within(menu).getAllByRole('link')
    expect(enlaces.map((a) => a.getAttribute('href'))).toEqual(SECCIONES.map((id) => `#${id}`))
    expect(enlaces[0]).toHaveAttribute('aria-current', 'location')
    expect(enlaces.slice(1).every((a) => !a.hasAttribute('aria-current'))).toBe(true)
  })

  it('el enlace "Saltar al contenido" apunta al main, que recibe el foco', () => {
    const { container } = pagina()
    expect(screen.getByRole('link', { name: 'Saltar al contenido' })).toHaveAttribute('href', '#contenido')
    const main = container.querySelector('main#contenido')!
    expect(main).toHaveAttribute('tabindex', '-1')
  })

  it.each([
    ['es', '/CV_Enmanuel_Guerrero.pdf', '/en/', 'Read in English'],
    ['en', '/Resume_Enmanuel_Guerrero.pdf', '/', 'Leer en español'],
  ] as const)('en %s: curriculum de su idioma y enlace al otro idioma', (idioma, cv, otra, texto) => {
    const { container } = pagina(idioma)
    const cvs = [...container.querySelectorAll('a[download]')].map((a) => a.getAttribute('href'))
    expect(cvs.length).toBeGreaterThanOrEqual(3)
    expect(new Set(cvs)).toEqual(new Set([cv]))
    const cambio = screen.getByRole('link', { name: texto })
    expect(cambio).toHaveAttribute('href', otra)
    expect(cambio).toHaveAttribute('hreflang', idioma === 'es' ? 'en' : 'es')
  })

  it('el contacto es el correo del dominio y nunca un Gmail ni un telefono', () => {
    const { container } = pagina()
    const mailtos = [...container.querySelectorAll('a[href^="mailto:"]')].map((a) => a.getAttribute('href'))
    expect(mailtos.length).toBeGreaterThan(0)
    expect(new Set(mailtos)).toEqual(new Set(['mailto:contacto@enmanuelguerrero.com']))
    expect(container.innerHTML).not.toMatch(/gmail|tel:|wa\.me|whatsapp/i)
  })

  it('los enlaces a otros sitios no envian el origen y lo anuncian al lector de pantalla', () => {
    const { container } = pagina()
    const externos = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')]
    expect(externos.length).toBeGreaterThan(0)
    for (const a of externos) {
      expect(a.getAttribute('href')).toMatch(/^https:\/\//)
      expect(a.rel.split(' ')).toEqual(expect.arrayContaining(['noopener', 'noreferrer']))
      expect(a).toHaveTextContent('(abre otro sitio)')
    }
  })

  it('las imagenes de contenido tienen texto alternativo y medidas (sin saltos de diseno)', () => {
    const { container } = pagina()
    for (const img of container.querySelectorAll('main img')) {
      expect(img.getAttribute('alt')).toBeTruthy()
      expect(img.getAttribute('width')).toBeTruthy()
      expect(img.getAttribute('height')).toBeTruthy()
    }
    // En el panel el logo es decorativo; la foto se describe (une la imagen con la persona).
    for (const img of container.querySelectorAll('header img')) expect(img.getAttribute('alt')).toBe(img.classList.contains('panel__foto') ? 'Enmanuel Guerrero, desarrollador full stack' : '')
    // La foto grande del JSON-LD tambien esta en la pagina (srcset), sin que el navegador la descargue a 80 px.
    const foto = container.querySelector('.panel__foto')!
    expect(foto.getAttribute('srcset')).toContain('/img/enmanuel-guerrero.jpg 1200w')
    expect(foto.getAttribute('sizes')).toBe('80px')
  })

  it('Horavia enlaza a la app y a su pagina; los otros destacados no tienen enlaces rotos', () => {
    pagina()
    expect(screen.getByRole('link', { name: /Abrir Horavia/ })).toHaveAttribute('href', 'https://horavia.eguerrero.dev')
    expect(screen.getByRole('link', { name: /Ver la página/ })).toHaveAttribute('href', 'https://eguerrero.dev/horavia/')
  })

  it('en ingles no queda texto de interfaz en espanol', () => {
    pagina('en')
    for (const texto of ['Experiencia', 'Formación', 'Contáctame', 'Descargar currículum', 'Otros proyectos', 'Saltar al contenido']) {
      expect(screen.queryByText(texto)).toBeNull()
    }
    expect(screen.getByRole('heading', { name: 'Experience' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Contact me' })).toHaveAttribute('href', '#contacto')
  })
})

describe('detalles de usabilidad', () => {
  it('el cambio de idioma sigue en la seccion que se esta leyendo (y sin ancla en la primera)', async () => {
    const { act } = await import('@testing-library/react')
    const { vi } = await import('vitest')
    let callback: IntersectionObserverCallback = () => {}
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(cb: IntersectionObserverCallback) {
          callback = cb
        }
        observe() {}
        disconnect() {}
      },
    )
    pagina()
    const enlace = screen.getByRole('link', { name: 'Read in English' })
    expect(enlace).toHaveAttribute('href', '/en/')
    act(() => callback([{ isIntersecting: true, target: document.getElementById('proyectos')! } as unknown as IntersectionObserverEntry], {} as IntersectionObserver))
    expect(enlace).toHaveAttribute('href', '/en/#proyectos')
    vi.unstubAllGlobals()
  })

  it('el boton del curriculum dice lo mismo en el panel y en contacto', () => {
    const { container } = pagina()
    const textos = [...container.querySelectorAll('a.boton[download]')].map((a) => a.textContent)
    expect(new Set(textos)).toEqual(new Set(['Descargar currículum (PDF)']))
  })

  it('los destacados sin enlace explican que el repositorio es privado; Coteja, publicada, enlaza a la app', () => {
    pagina()
    expect(screen.getAllByText('Repositorio privado.')).toHaveLength(2)
    expect(screen.getByRole('link', { name: /Abrir Coteja/ })).toHaveAttribute('href', 'https://coteja.eguerrero.dev')
  })
})

describe('pie: enlace discreto al sitio independiente', () => {
  it.each([
    ['es', 'Proyectos propios y trabajo independiente:', 'https://eguerrero.dev/'],
    ['en', 'Own projects and independent work:', 'https://eguerrero.dev/en/'],
  ] as const)('en %s lo presenta como "%s" y lleva al sitio en el mismo idioma', (idioma, texto, href) => {
    const { container } = pagina(idioma)
    const pie = container.querySelector('footer.pie')!
    expect(pie).toHaveTextContent(texto)
    const enlace = within(pie as HTMLElement).getByRole('link', { name: /eguerrero\.dev/ })
    expect(enlace).toHaveAttribute('href', href)
    expect(enlace.getAttribute('rel')).toBe('noopener noreferrer')
  })
})
