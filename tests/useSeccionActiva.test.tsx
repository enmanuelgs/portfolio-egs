import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useSeccionActiva } from '../src/hooks/useSeccionActiva'

const IDS = ['a', 'b', 'c'] as const

function Prueba({ ids = IDS }: { ids?: readonly string[] }) {
  const activa = useSeccionActiva(ids)
  return (
    <>
      {ids.map((id) => (
        <section key={id} id={id} />
      ))}
      <output>{activa}</output>
    </>
  )
}

/** IntersectionObserver falso: guarda el callback para disparar entradas a mano. */
function observadorFalso() {
  const estado = { callback: null as IntersectionObserverCallback | null, observados: [] as Element[], desconectado: false }
  class Falso {
    constructor(cb: IntersectionObserverCallback) {
      estado.callback = cb
    }
    observe(el: Element) {
      estado.observados.push(el)
    }
    disconnect() {
      estado.desconectado = true
    }
  }
  vi.stubGlobal('IntersectionObserver', Falso)
  const disparar = (id: string, isIntersecting = true) =>
    act(() => estado.callback!([{ isIntersecting, target: document.getElementById(id)! } as unknown as IntersectionObserverEntry], {} as IntersectionObserver))
  return { estado, disparar }
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('useSeccionActiva', () => {
  it('empieza en la primera seccion', () => {
    observadorFalso()
    render(<Prueba />)
    expect(screen.getByRole('status')).toHaveTextContent('a')
  })

  it('observa todas las secciones y cambia a la que entra en la franja', () => {
    const { estado, disparar } = observadorFalso()
    render(<Prueba />)
    expect(estado.observados.map((el) => el.id)).toEqual(['a', 'b', 'c'])
    disparar('c')
    expect(screen.getByRole('status')).toHaveTextContent('c')
  })

  it('una entrada que sale de la franja no cambia la seccion', () => {
    const { disparar } = observadorFalso()
    render(<Prueba />)
    disparar('b')
    disparar('c', false)
    expect(screen.getByRole('status')).toHaveTextContent('b')
  })

  it('se desconecta al desmontar', () => {
    const { estado } = observadorFalso()
    const { unmount } = render(<Prueba />)
    unmount()
    expect(estado.desconectado).toBe(true)
  })

  it('sin IntersectionObserver (navegador viejo) se queda en la primera sin fallar', () => {
    vi.stubGlobal('IntersectionObserver', undefined)
    render(<Prueba />)
    expect(screen.getByRole('status')).toHaveTextContent('a')
  })

  it('si ninguna seccion existe en el DOM no crea el observador', () => {
    const { estado } = observadorFalso()
    function SinSecciones() {
      return <output>{useSeccionActiva(['x', 'y'])}</output>
    }
    render(<SinSecciones />)
    expect(estado.callback).toBeNull()
    expect(screen.getByRole('status')).toHaveTextContent('x')
  })
})

describe('useSeccionActiva: casos adversariales', () => {
  it('observa solo las secciones que existen y ignora ids fantasma', () => {
    const { estado, disparar } = observadorFalso()
    function Parcial() {
      const activa = useSeccionActiva(['a', 'fantasma', 'c'] as const)
      return (
        <>
          <section id="a" />
          <section id="c" />
          <output>{activa}</output>
        </>
      )
    }
    render(<Parcial />)
    expect(estado.observados.map((el) => el.id)).toEqual(['a', 'c'])
    disparar('c')
    expect(screen.getByRole('status')).toHaveTextContent('c')
  })

  it('con ids vacios no revienta (ids[0] indefinido)', () => {
    observadorFalso()
    expect(() => render(<Prueba ids={[]} />)).not.toThrow()
  })

  it('si varias entradas intersectan a la vez, toma una valida y no falla', () => {
    const { estado } = observadorFalso()
    render(<Prueba />)
    act(() =>
      estado.callback!(
        ['b', 'c'].map((id) => ({ isIntersecting: true, target: document.getElementById(id)! }) as unknown as IntersectionObserverEntry),
        {} as IntersectionObserver,
      ),
    )
    expect(['b', 'c']).toContain(screen.getByRole('status').textContent)
  })
})

describe('useSeccionActiva al final de la pagina', () => {
  function alFinal(si: boolean) {
    Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: 2000 })
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 })
    Object.defineProperty(window, 'scrollY', { configurable: true, value: si ? 1200 : 300 })
  }

  it('al llegar al fondo marca la ultima seccion aunque no cruce la franja', () => {
    observadorFalso()
    render(<Prueba />)
    alFinal(true)
    act(() => {
      window.dispatchEvent(new Event('scroll'))
    })
    expect(screen.getByRole('status')).toHaveTextContent('c')
  })

  it('al fondo, una entrada de otra seccion no le quita la marca a la ultima', () => {
    const { disparar } = observadorFalso()
    render(<Prueba />)
    alFinal(true)
    disparar('b')
    expect(screen.getByRole('status')).toHaveTextContent('c')
  })

  it('lejos del fondo, desplazarse no cambia la seccion', () => {
    observadorFalso()
    render(<Prueba />)
    alFinal(false)
    act(() => {
      window.dispatchEvent(new Event('scroll'))
    })
    expect(screen.getByRole('status')).toHaveTextContent('a')
  })

  it('al desmontar deja de escuchar el desplazamiento', () => {
    observadorFalso()
    const quitar = vi.spyOn(window, 'removeEventListener')
    const { unmount } = render(<Prueba />)
    unmount()
    expect(quitar).toHaveBeenCalledWith('scroll', expect.any(Function))
  })
})
