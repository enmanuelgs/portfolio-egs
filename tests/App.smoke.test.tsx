import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../src/App'
import { render as renderPagina } from '../src/entry-server'

describe('portada (humo)', () => {
  it('muestra el nombre como unico h1 y el puesto', () => {
    render(<App />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 1, name: 'Enmanuel Guerrero' })).toBeInTheDocument()
    expect(screen.getByText('Desarrollador full stack')).toBeInTheDocument()
  })

  it('el prerender produce un h1 en cada idioma (el build falla sin el)', () => {
    expect(renderPagina('es').html).toContain('<h1')
    expect(renderPagina('en').html).toContain('Full stack developer')
  })
})
