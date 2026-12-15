import type { PorIdioma } from '../i18n/idioma'

export interface Titulo {
  fechas: string
  nombre: string
  institucion: string
  merito: string
}

export interface Curso {
  fechas: string
  nombre: string
  institucion: string
}

interface Formacion {
  titulo: string
  titulos: readonly Titulo[]
  continuaTitulo: string
  cursos: readonly Curso[]
  idiomasEtiqueta: string
  idiomas: string
}

export const formacion: PorIdioma<Formacion> = {
  es: {
    titulo: 'Formación',
    titulos: [
      {
        fechas: '2024 — 2026',
        nombre: 'Técnico Superior en Desarrollo de Software',
        institucion: 'Instituto Tecnológico de Las Américas (ITLA)',
        merito: 'Summa Cum Laude',
      },
      {
        fechas: '2020 — 2023',
        nombre: 'Bachiller Técnico en Desarrollo y Administración de Aplicaciones Informáticas',
        institucion: 'Politécnico Belisario Peguero Guerrero',
        merito: 'Graduado de honor · índice 98 / 100',
      },
    ],
    continuaTitulo: 'Formación continua',
    cursos: [
      { fechas: 'En curso', nombre: 'Programación Web con Angular', institucion: 'ITLA' },
      { fechas: '2025 — 2026', nombre: 'Programador Web Full Stack', institucion: 'Talento Digital, Instituto Dominicano de las Telecomunicaciones (INDOTEL)' },
      { fechas: '2025', nombre: 'Programa de Iniciación en Competencias Digitales', institucion: 'IMMUNE Technology Institute (Madrid, España)' },
      { fechas: '2024', nombre: 'Programación Web en JavaScript', institucion: 'ITLA' },
      { fechas: '2023', nombre: 'Programación de páginas web con JavaScript y HTML', institucion: 'Centro de Tecnología Universal (CENTU)' },
    ],
    idiomasEtiqueta: 'Idiomas',
    idiomas: 'español (nativo) e inglés (avanzado, Universidad Autónoma de Santo Domingo).',
  },
  en: {
    titulo: 'Education',
    titulos: [
      {
        fechas: '2024 — 2026',
        nombre: 'Associate Degree in Software Development',
        institucion: 'Instituto Tecnológico de Las Américas (ITLA)',
        merito: 'Summa Cum Laude',
      },
      {
        fechas: '2020 — 2023',
        nombre: 'Technical High School Diploma in Software Development and Administration',
        institucion: 'Politécnico Belisario Peguero Guerrero',
        merito: 'Honor graduate · GPA 98 / 100',
      },
    ],
    continuaTitulo: 'Continuing education',
    cursos: [
      { fechas: 'In progress', nombre: 'Web Programming with Angular', institucion: 'ITLA' },
      { fechas: '2025 — 2026', nombre: 'Full Stack Web Developer', institucion: 'Talento Digital, Dominican Telecommunications Institute (INDOTEL)' },
      { fechas: '2025', nombre: 'Introduction to Digital Skills Program', institucion: 'IMMUNE Technology Institute (Madrid, Spain)' },
      { fechas: '2024', nombre: 'Web Programming in JavaScript', institucion: 'ITLA' },
      { fechas: '2023', nombre: 'Web Page Programming with JavaScript and HTML', institucion: 'Centro de Tecnología Universal (CENTU)' },
    ],
    idiomasEtiqueta: 'Languages',
    idiomas: 'Spanish (native) and English (advanced, Universidad Autónoma de Santo Domingo).',
  },
}
