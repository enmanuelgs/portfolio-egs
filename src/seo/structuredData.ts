import { portada, site } from '../config/site'
import { panel, STACK } from '../content/panel'
import type { Idioma } from '../i18n/idioma'

/** Fecha de la ultima revision del contenido (ProfilePage.dateModified); cambiarla junto con el sitemap. */
export const ACTUALIZADO = '2026-12-17'

/** Foto de perfil grande para buscadores; la del panel es una copia chica de esta. */
export const FOTO = { src: '/img/enmanuel-guerrero.jpg', lado: 1200 } as const

/**
 * Datos estructurados (schema.org). Esta es la ficha principal de la persona: eguerrero.dev apunta a este @id.
 * Se arma con los mismos datos que muestra la pagina, en su idioma.
 */
export function buildStructuredData(idioma: Idioma = 'es') {
  const personId = `${site.url}/#persona`
  const fotoId = `${site.url}/#foto`
  const url = `${site.url}${portada[idioma]}`
  const itla = {
    '@type': 'EducationalOrganization',
    name: 'Instituto Tecnológico de Las Américas (ITLA)',
    url: 'https://itla.edu.do',
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#sitio`,
        url: `${site.url}/`,
        name: site.name,
        inLanguage: ['es', 'en'],
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#pagina`,
        url,
        inLanguage: idioma,
        isPartOf: { '@id': `${site.url}/#sitio` },
        // Google pide fecha y hora con zona (ISO 8601 completo); la fecha sola da aviso en Search Console.
        dateModified: `${ACTUALIZADO}T00:00:00-04:00`,
        primaryImageOfPage: { '@id': fotoId },
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: site.name,
        // El nombre completo une en Google las busquedas con y sin el segundo apellido.
        alternateName: 'Enmanuel Guerrero Santana',
        givenName: 'Enmanuel',
        familyName: 'Guerrero Santana',
        // Foto grande (1200 px): Google pide imagenes amplias para mostrarlas junto al nombre.
        image: {
          '@type': 'ImageObject',
          '@id': fotoId,
          url: `${site.url}${FOTO.src}`,
          contentUrl: `${site.url}${FOTO.src}`,
          width: FOTO.lado,
          height: FOTO.lado,
          caption: site.name,
        },
        url: `${site.url}/`,
        jobTitle: panel[idioma].puesto,
        description: panel[idioma].resumen,
        email: `mailto:${site.email}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Santo Domingo', addressCountry: 'DO' },
        worksFor: itla,
        alumniOf: [itla, { '@type': 'EducationalOrganization', name: 'Politécnico Belisario Peguero Guerrero' }],
        knowsAbout: ['.NET', ...STACK, 'Clean Architecture'],
        knowsLanguage: ['es', 'en'],
        sameAs: [site.links.github, site.links.linkedin, 'https://eguerrero.dev/'],
      },
    ],
  }
}

/** JSON listo para ir dentro de <script type="application/ld+json">: escapa "<" para que nada cierre la etiqueta. */
export function structuredDataJson(idioma: Idioma = 'es'): string {
  return JSON.stringify(buildStructuredData(idioma)).replaceAll('<', '\\u003c')
}
