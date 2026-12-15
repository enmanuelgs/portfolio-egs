import type { PorIdioma } from '../i18n/idioma'
import type { Seccion } from './secciones'

interface Panel {
  puesto: string
  lugar: string
  resumen: string
  stackEtiqueta: string
  menuEtiqueta: string
  menu: Record<Seccion, string>
  contactar: string
  descargarCv: string
  enlacesEtiqueta: string
  idiomaEtiqueta: string
  otroIdioma: string
  saltar: string
  fotoAlt: string
}

/** Tecnologias del panel; son nombres propios y no se traducen. */
export const STACK = [
  'C#',
  'ASP.NET Core',
  'Entity Framework Core',
  'SQL Server',
  'PostgreSQL',
  'React',
  'Angular',
  'TypeScript',
  'Flutter',
  'Docker',
  'Azure DevOps',
] as const

export const panel: PorIdioma<Panel> = {
  es: {
    puesto: 'Desarrollador full stack',
    lugar: 'Santo Domingo, República Dominicana',
    resumen: 'Construyo sistemas institucionales que otros pueden mantener: APIs seguras, bases de datos sólidas e interfaces claras.',
    stackEtiqueta: 'Mi stack',
    menuEtiqueta: 'Secciones',
    menu: { sobre: 'Sobre mí', experiencia: 'Experiencia', proyectos: 'Proyectos', formacion: 'Formación', contacto: 'Contacto' },
    contactar: 'Contáctame',
    descargarCv: 'Descargar currículum (PDF)',
    enlacesEtiqueta: 'Enlaces',
    idiomaEtiqueta: 'Idioma',
    otroIdioma: 'Read in English',
    saltar: 'Saltar al contenido',
    fotoAlt: 'Enmanuel Guerrero, desarrollador full stack',
  },
  en: {
    puesto: 'Full stack developer',
    lugar: 'Santo Domingo, Dominican Republic',
    resumen: 'I build institutional systems that others can maintain: secure APIs, solid databases and clear interfaces.',
    stackEtiqueta: 'My stack',
    menuEtiqueta: 'Sections',
    menu: { sobre: 'About', experiencia: 'Experience', proyectos: 'Projects', formacion: 'Education', contacto: 'Contact' },
    contactar: 'Contact me',
    descargarCv: 'Download résumé (PDF)',
    enlacesEtiqueta: 'Links',
    idiomaEtiqueta: 'Language',
    otroIdioma: 'Leer en español',
    saltar: 'Skip to content',
    fotoAlt: 'Enmanuel Guerrero, full stack developer',
  },
}
