import type { PorIdioma } from '../i18n/idioma'

/** Logo de la institucion: archivo en public/img y si va sobre fondo royal (logo blanco) o claro. */
export interface Logo {
  src: string
  alt: string
  fondo: 'royal' | 'claro'
}

export interface Puesto {
  fechas: string
  cargo: string
  lugar: string
  logo?: Logo
  descripcion: string
  etiquetas: readonly string[]
}

interface Experiencia {
  titulo: string
  puestos: readonly Puesto[]
  verCv: string
}

const ITLA = { src: '/img/itla.webp', fondo: 'royal' } as const
const MINERD = { src: '/img/minerd.webp', fondo: 'claro' } as const

export const experiencia: PorIdioma<Experiencia> = {
  es: {
    titulo: 'Experiencia',
    puestos: [
      {
        fechas: 'Ago 2026 — Hoy',
        cargo: 'Técnico de Programación',
        lugar: 'Instituto Tecnológico de Las Américas (ITLA)',
        logo: { ...ITLA, alt: 'Logo del ITLA' },
        descripcion: 'APIs en .NET 10 con Clean Architecture, EF Core, SQL Server, JWT y SSO. Angular con SignalR. Revisiones de seguridad y CI/CD en Azure DevOps.',
        etiquetas: ['.NET 10', 'Angular', 'SQL Server', 'Azure DevOps'],
      },
      {
        fechas: 'Abr — Jul 2026',
        cargo: 'Desarrollador de Software (pasantía)',
        lugar: 'Ministerio de Educación de la República Dominicana (MINERD)',
        logo: { ...MINERD, alt: 'Logo del MINERD' },
        descripcion: 'Backend con .NET 8, CQRS y MediatR; interfaces con React 19, TypeScript, SWR y MUI.',
        etiquetas: ['.NET 8', 'CQRS', 'React 19', 'TypeScript'],
      },
      {
        fechas: 'Ene — Ago 2022',
        cargo: 'Desarrollador',
        lugar: 'Politécnico Belisario Peguero Guerrero',
        descripcion: 'Lideré con SCRUM el sistema de registro estudiantil, con su documentación técnica.',
        etiquetas: ['SCRUM'],
      },
    ],
    verCv: 'Ver currículum completo',
  },
  en: {
    titulo: 'Experience',
    puestos: [
      {
        fechas: 'Aug 2026 — Present',
        cargo: 'Programming Technician',
        lugar: 'Instituto Tecnológico de Las Américas (ITLA)',
        logo: { ...ITLA, alt: 'ITLA logo' },
        descripcion: 'APIs in .NET 10 with Clean Architecture, EF Core, SQL Server, JWT and SSO. Angular with SignalR. Security reviews and CI/CD in Azure DevOps.',
        etiquetas: ['.NET 10', 'Angular', 'SQL Server', 'Azure DevOps'],
      },
      {
        fechas: 'Apr — Jul 2026',
        cargo: 'Software Developer (internship)',
        lugar: 'Ministry of Education of the Dominican Republic (MINERD)',
        logo: { ...MINERD, alt: 'MINERD logo' },
        descripcion: 'Backend with .NET 8, CQRS and MediatR; interfaces with React 19, TypeScript, SWR and MUI.',
        etiquetas: ['.NET 8', 'CQRS', 'React 19', 'TypeScript'],
      },
      {
        fechas: 'Jan — Aug 2022',
        cargo: 'Developer',
        lugar: 'Politécnico Belisario Peguero Guerrero',
        descripcion: 'I led the student registration system with SCRUM, including its technical documentation.',
        etiquetas: ['SCRUM'],
      },
    ],
    verCv: 'View full résumé',
  },
}
