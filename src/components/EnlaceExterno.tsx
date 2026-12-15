import type { ReactNode } from 'react'
import { contacto } from '../content/contacto'
import { useTextos } from '../i18n/idioma'

interface Props {
  href: string
  className?: string
  children: ReactNode
}

/** Enlace a otro sitio: misma pestana, sin enviar el origen, y avisa al lector de pantalla que sale del sitio. */
export function EnlaceExterno({ href, className, children }: Props) {
  const t = useTextos(contacto)
  return (
    <a href={href} className={className} rel="noopener noreferrer">
      {children}
      <span className="sr-only"> {t.externo}</span>
    </a>
  )
}
