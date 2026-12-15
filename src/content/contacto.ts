import type { PorIdioma } from '../i18n/idioma'

interface Contacto {
  titulo: string
  texto: string
  escribir: string
  descargarCv: string
  pie: string
  independiente: string
  externo: string
}

export const contacto: PorIdioma<Contacto> = {
  es: {
    titulo: '¿Buscas a alguien para tu equipo?',
    texto: 'Escríbeme o descarga mi currículum.',
    escribir: 'Escríbeme',
    descargarCv: 'Descargar currículum (PDF)',
    pie: 'Diseñado y construido por Enmanuel Guerrero Santana.',
    independiente: 'Proyectos propios y trabajo independiente:',
    externo: '(abre otro sitio)',
  },
  en: {
    titulo: 'Looking for someone to join your team?',
    texto: 'Write to me or download my résumé.',
    escribir: 'Write to me',
    descargarCv: 'Download résumé (PDF)',
    pie: 'Designed and built by Enmanuel Guerrero Santana.',
    independiente: 'Own projects and independent work:',
    externo: '(opens another site)',
  },
}
