import type { Idioma } from '../i18n/idioma'

/** Datos fijos del sitio. Contacto: solo el correo del dominio; nunca el Gmail ni el telefono personal. */
export const site = {
  url: 'https://enmanuelguerrero.com',
  name: 'Enmanuel Guerrero',
  email: 'contacto@enmanuelguerrero.com',
  links: {
    github: 'https://github.com/enmanuelgs',
    linkedin: 'https://www.linkedin.com/in/enmanuel-guerrero-698b80247/',
  },
} as const

/** Curriculum en el idioma de la pagina. */
export const curriculum: Record<Idioma, string> = {
  es: '/CV_Enmanuel_Guerrero.pdf',
  en: '/Resume_Enmanuel_Guerrero.pdf',
}

/** Ruta de la portada en cada idioma. */
export const portada: Record<Idioma, string> = { es: '/', en: '/en/' }
