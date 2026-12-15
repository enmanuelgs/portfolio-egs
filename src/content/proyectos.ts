import type { PorIdioma } from '../i18n/idioma'

export interface Enlace {
  texto: string
  href: string
}

export interface Destacado {
  nombre: string
  descripcion: string
  imagen: { src: string; alt: string }
  enlaces: readonly Enlace[]
  /** Por que no hay enlace (codigo privado), para que el lector no lo busque. */
  nota?: string
}

export interface Otro {
  nombre: string
  descripcion: string
  /** Solo los repositorios publicos llevan enlace. */
  href?: string
}

interface Proyectos {
  titulo: string
  destacados: readonly Destacado[]
  otrosTitulo: string
  otros: readonly Otro[]
  verGithub: string
}

const HORAVIA_APP = 'https://horavia.eguerrero.dev'
const HORAVIA_PAGINA = 'https://eguerrero.dev/horavia/'
const GH = 'https://github.com/enmanuelgs'

export const proyectos: PorIdioma<Proyectos> = {
  es: {
    titulo: 'Proyectos destacados',
    destacados: [
      {
        nombre: 'Horavia',
        descripcion: 'Agenda de citas en línea para negocios, con agenda en vivo y avisos por correo. En producción.',
        imagen: { src: '/img/horavia.webp', alt: 'Página de reservas de Horavia' },
        enlaces: [
          { texto: 'Abrir la app', href: HORAVIA_APP },
          { texto: 'Ver la página', href: HORAVIA_PAGINA },
        ],
      },
      {
        nombre: 'Coteja · web y Android',
        descripcion: 'Tareas, calendario y finanzas personales, sincronizadas entre la web y Android y conectadas a Google y Outlook.',
        imagen: { src: '/img/coteja.webp', alt: 'Pantalla de Tareas en Coteja' },
        enlaces: [],
        nota: 'Repositorio privado.',
      },
      {
        nombre: 'Ventas, inventario y fiados',
        descripcion: 'Punto de venta con inventario por sucursal, cuentas por cobrar, caja y auditoría, pensado para vender sin internet.',
        imagen: { src: '/img/ventas.webp', alt: 'Resumen del día del punto de venta' },
        enlaces: [],
        nota: 'Repositorio privado.',
      },
      {
        nombre: 'SIPAD · tesis',
        descripcion: 'Sistema predictivo de deserción escolar con 12 servicios ETL y API REST.',
        imagen: { src: '/img/sipad.webp', alt: 'Pantalla de Cobertura Educativa en SIPAD' },
        enlaces: [],
        nota: 'Repositorio privado.',
      },
    ],
    otrosTitulo: 'Otros proyectos',
    otros: [
      { nombre: 'guerrero', descripcion: 'Librería de interfaz propia, React y Flutter.' },
      { nombre: 'SEGMUN', descripcion: 'Evaluación de Modelos de Naciones Unidas, .NET 9 y React.' },
      { nombre: 'OpinionsAnalytics', descripcion: 'ETL de opiniones de clientes, C# y SQL Server.', href: `${GH}/OpinionsAnalytics` },
      { nombre: 'Agenda Multicapas', descripcion: 'Contactos sobre una API multicapas, React.', href: `${GH}/agendaMulticapasReact` },
      { nombre: 'Mokepon', descripcion: 'Juego web para practicar el DOM.', href: `${GH}/mokepon` },
    ],
    verGithub: 'Ver todos en GitHub',
  },
  en: {
    titulo: 'Featured projects',
    destacados: [
      {
        nombre: 'Horavia',
        descripcion: 'Online appointment booking for businesses, with a live schedule and email notifications. In production.',
        imagen: { src: '/img/horavia.webp', alt: 'Horavia booking page' },
        enlaces: [
          { texto: 'Open the app', href: HORAVIA_APP },
          { texto: 'See the page', href: HORAVIA_PAGINA },
        ],
      },
      {
        nombre: 'Coteja · web and Android',
        descripcion: 'Personal tasks, calendar and finances, synced between the web and Android and connected to Google and Outlook.',
        imagen: { src: '/img/coteja.webp', alt: 'Tasks screen in Coteja' },
        enlaces: [],
        nota: 'Private repository.',
      },
      {
        nombre: 'Sales, inventory and store credit',
        descripcion: 'Point of sale with per-branch inventory, accounts receivable, cash register and auditing, built to keep selling offline.',
        imagen: { src: '/img/ventas.webp', alt: 'Daily summary of the point of sale' },
        enlaces: [],
        nota: 'Private repository.',
      },
      {
        nombre: 'SIPAD · thesis',
        descripcion: 'Predictive school dropout system with 12 ETL services and a REST API.',
        imagen: { src: '/img/sipad.webp', alt: 'Education Coverage screen in SIPAD' },
        enlaces: [],
        nota: 'Private repository.',
      },
    ],
    otrosTitulo: 'Other projects',
    otros: [
      { nombre: 'guerrero', descripcion: 'My own UI library, React and Flutter.' },
      { nombre: 'SEGMUN', descripcion: 'Model United Nations evaluation, .NET 9 and React.' },
      { nombre: 'OpinionsAnalytics', descripcion: 'Customer review ETL, C# and SQL Server.', href: `${GH}/OpinionsAnalytics` },
      { nombre: 'Multilayer Contacts', descripcion: 'Contacts on a multilayer API, React.', href: `${GH}/agendaMulticapasReact` },
      { nombre: 'Mokepon', descripcion: 'Web game to practice the DOM.', href: `${GH}/mokepon` },
    ],
    verGithub: 'See all on GitHub',
  },
}
