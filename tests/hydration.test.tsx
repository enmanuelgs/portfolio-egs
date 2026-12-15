// Hidrata en jsdom el HTML del prerenderizado y exige cero errores/avisos de React (React de desarrollo avisa de cada desfase).
import { act } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App'
import { render } from '../src/entry-server'
import { IdiomaContext, idiomaDelDocumento, type Idioma } from '../src/i18n/idioma'

afterEach(() => {
  vi.restoreAllMocks()
  document.body.innerHTML = ''
  document.documentElement.lang = 'es'
})

describe.each(['es', 'en'] as Idioma[])('hidratacion de la portada %s', (idioma) => {
  it('no produce errores ni avisos de consola y conserva el DOM prerenderizado', async () => {
    const errores = vi.spyOn(console, 'error').mockImplementation(() => {})
    const avisos = vi.spyOn(console, 'warn').mockImplementation(() => {})
    document.documentElement.lang = idioma
    const { html } = render(idioma)
    document.body.innerHTML = `<div id="root">${html}</div>`
    const root = document.getElementById('root')!
    const antes = root.innerHTML
    await act(async () => {
      hydrateRoot(
        root,
        <StrictMode>
          <IdiomaContext.Provider value={idiomaDelDocumento(document)}>
            <App />
          </IdiomaContext.Provider>
        </StrictMode>,
      )
    })
    expect(errores.mock.calls).toEqual([])
    expect(avisos.mock.calls).toEqual([])
    expect(root.innerHTML).toBe(antes)
  })
})
