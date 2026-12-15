import { createContext, useContext } from 'react'

export type Idioma = 'es' | 'en'

/**
 * La misma forma que el original en espanol, con los textos como string. Obliga a que la version en ingles
 * tenga exactamente las mismas claves (y la misma cantidad de elementos en las listas fijas).
 */
export type Traducido<T> = T extends string
  ? string
  : T extends readonly unknown[]
    ? { readonly [K in keyof T]: Traducido<T[K]> }
    : T extends object
      ? { readonly [K in keyof T]: Traducido<T[K]> }
      : T

/** Textos de un bloque en cada idioma. */
export type PorIdioma<T> = { readonly es: T; readonly en: Traducido<T> }

/** Idioma de la pagina: cada entrada lo provee con <IdiomaContext.Provider value={idioma}> segun su <html lang>. */
export const IdiomaContext = createContext<Idioma>('es')

export function useIdioma(): Idioma {
  return useContext(IdiomaContext)
}

/** Los textos del idioma de la pagina; sin proveedor (pruebas), los de espanol. */
export function useTextos<T>(textos: PorIdioma<T>): T {
  return textos[useIdioma()] as T
}

/** Idioma de un documento ya cargado: el lang del <html>, con espanol por defecto. */
export function idiomaDelDocumento(doc: Document): Idioma {
  return doc.documentElement.lang.startsWith('en') ? 'en' : 'es'
}
