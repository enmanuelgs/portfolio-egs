import type { PorIdioma } from '../i18n/idioma'

interface Contacto {
  titulo: string
  texto: string
  escribir: string
  descargarCv: string
  pie: string
  externo: string
}

export const contacto: PorIdioma<Contacto> = {
  es: {
    titulo: '¿Buscas a alguien para tu equipo?',
    texto: 'Escríbeme o descarga mi currículum.',
    escribir: 'Escríbeme',
    descargarCv: 'Descargar currículum (PDF)',
    pie: 'Diseñado y construido por Enmanuel Guerrero Santana.',
    externo: '(abre otro sitio)',
  },
  en: {
    titulo: 'Looking for someone to join your team?',
    texto: 'Write to me or download my résumé.',
    escribir: 'Write to me',
    descargarCv: 'Download résumé (PDF)',
    pie: 'Designed and built by Enmanuel Guerrero Santana.',
    externo: '(opens another site)',
  },
}
