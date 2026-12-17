import { curriculum, portada, site } from '../config/site'
import { panel, STACK } from '../content/panel'
import { SECCIONES } from '../content/secciones'
import { useIdioma, useTextos } from '../i18n/idioma'
import { useSeccionActiva } from '../hooks/useSeccionActiva'
import { EnlaceExterno } from './EnlaceExterno'
import { Etiquetas } from './Etiquetas'
import { FOTO } from '../seo/structuredData'

/** Panel de identidad (royal): fijo a la izquierda en escritorio, cabecera en tablet y celular. */
export function Panel() {
  const idioma = useIdioma()
  const t = useTextos(panel)
  const activa = useSeccionActiva(SECCIONES)
  const otro = idioma === 'es' ? 'en' : 'es'
  // Las secciones tienen los mismos ids en los dos idiomas: al cambiar se sigue en la misma. En la primera no se agrega
  // el ancla, porque en celular saltaria la cabecera.
  const enOtroIdioma = activa === SECCIONES[0] ? portada[otro] : `${portada[otro]}#${activa}`

  return (
    <header className="panel on-ink">
      <div className="panel__cuerpo">
        <div className="panel__arriba">
          <img className="panel__logo" src="/img/logo.svg" alt="" width="137" height="28" />
          <a className="panel__idioma" href={enOtroIdioma} hrefLang={otro} lang={otro}>
            {t.otroIdioma}
          </a>
        </div>
        {/* La de 1200 nunca la baja el navegador a 80 px; esta en srcset para que Google vea en la pagina la foto grande del JSON-LD. */}
        <img
          className="panel__foto"
          src="/img/enmanuel-guerrero.webp"
          srcSet={`/img/enmanuel-guerrero.webp 240w, ${FOTO.src} ${FOTO.lado}w`}
          sizes="80px"
          alt={t.fotoAlt}
          width="80"
          height="80"
        />
        <h1 className="panel__nombre">{site.name}</h1>
        <p className="panel__puesto">{t.puesto}</p>
        <p className="panel__lugar">{t.lugar}</p>
        <Etiquetas items={STACK} etiqueta={t.stackEtiqueta} variante="royal" />
        <p className="panel__resumen">{t.resumen}</p>

        <nav className="menu" aria-label={t.menuEtiqueta}>
          <ul>
            {SECCIONES.map((id) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={activa === id ? 'location' : undefined}>
                  <span className="menu__linea" aria-hidden="true" />
                  {t.menu[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="panel__pie">
          <div className="acciones">
            <a className="boton boton--principal" href="#contacto">
              {t.contactar}
            </a>
            <a className="boton boton--borde" href={curriculum[idioma]} download>
              {t.descargarCv}
            </a>
          </div>
          <ul className="panel__enlaces" aria-label={t.enlacesEtiqueta}>
            <li>
              <EnlaceExterno href={site.links.github}>GitHub</EnlaceExterno>
            </li>
            <li>
              <EnlaceExterno href={site.links.linkedin}>LinkedIn</EnlaceExterno>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
