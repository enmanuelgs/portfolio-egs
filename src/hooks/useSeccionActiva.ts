import { useEffect, useState } from 'react'

/**
 * Seccion que se esta leyendo: la que cruza una franja horizontal en el 40 % superior de la ventana.
 * Al llegar al final de la pagina gana la ultima: es corta y nunca alcanza esa franja.
 * Antes de hidratar (y sin IntersectionObserver) se toma la primera, asi el HTML prerenderizado ya marca una.
 */
export function useSeccionActiva<T extends string>(ids: readonly T[]): T {
  const [activa, setActiva] = useState<T>(ids[0])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const elementos = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
    if (elementos.length === 0) return
    const ultima = elementos[elementos.length - 1].id as T

    // Solo cuenta si la pagina tiene scroll; una pagina mas corta que la ventana no esta "al final".
    const alFinal = () => {
      const alto = document.documentElement.scrollHeight
      return alto > window.innerHeight && window.innerHeight + window.scrollY >= alto - 2
    }
    const observer = new IntersectionObserver(
      (entradas) => {
        if (alFinal()) return setActiva(ultima)
        const visible = entradas.find((e) => e.isIntersecting)
        if (visible) setActiva(visible.target.id as T)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    const alDesplazar = () => {
      if (alFinal()) setActiva(ultima)
    }
    elementos.forEach((el) => observer.observe(el))
    window.addEventListener('scroll', alDesplazar, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', alDesplazar)
    }
  }, [ids])

  return activa
}
