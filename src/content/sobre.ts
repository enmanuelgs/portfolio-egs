import type { PorIdioma } from '../i18n/idioma'

/** Un parrafo es una lista de trozos: el texto en `destacado` va resaltado. */
export type Trozo = string | { readonly destacado: string }

interface Sobre {
  titulo: string
  parrafos: readonly (readonly Trozo[])[]
}

export const sobre: PorIdioma<Sobre> = {
  es: {
    titulo: 'Sobre mí',
    parrafos: [
      [
        'Soy Enmanuel Guerrero Santana, desarrollador de software full stack en Santo Domingo, especializado en .NET y Angular.',
      ],
      [
        'Me gradué ',
        { destacado: 'Summa Cum Laude' },
        ' del Técnico Superior en Desarrollo de Software del Instituto Tecnológico de Las Américas (ITLA), en Santo Domingo, República Dominicana. Hoy trabajo en el propio ITLA como desarrollador full stack: construyo las APIs en .NET 10 y sus interfaces en Angular, y lidero la migración de sistemas a Clean Architecture.',
      ],
      [
        'Antes colaboré en el backend institucional del ',
        { destacado: 'Ministerio de Educación de la República Dominicana (MINERD)' },
        '. Fuera del trabajo construyo productos propios, como Horavia, y participo en debates y Modelos de Naciones Unidas.',
      ],
    ],
  },
  en: {
    titulo: 'About',
    parrafos: [
      [
        'I am Enmanuel Guerrero Santana, a full stack software developer in Santo Domingo who specializes in .NET and Angular.',
      ],
      [
        'I graduated ',
        { destacado: 'Summa Cum Laude' },
        ' from the Associate Degree in Software Development at the Instituto Tecnológico de Las Américas (ITLA), in Santo Domingo, Dominican Republic. Today I work at ITLA itself as a full stack developer: I build the APIs in .NET 10 and their interfaces in Angular, and I lead the migration of systems to Clean Architecture.',
      ],
      [
        'Before that I worked on the institutional backend of the ',
        { destacado: 'Ministry of Education of the Dominican Republic (MINERD)' },
        '. Outside of work I build my own products, such as Horavia, and I take part in debate and Model United Nations.',
      ],
    ],
  },
}
