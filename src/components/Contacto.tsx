import { curriculum, site } from '../config/site'
import { contacto } from '../content/contacto'
import { useIdioma, useTextos } from '../i18n/idioma'
import { EnlaceExterno } from './EnlaceExterno'

export function Contacto() {
  const idioma = useIdioma()
  const t = useTextos(contacto)
  return (
    <section id="contacto" className="seccion contacto on-ink" aria-labelledby="t-contacto">
      <h2 id="t-contacto" className="contacto__titulo">
        {t.titulo}
      </h2>
      <p>{t.texto}</p>
      <div className="acciones">
        <a className="boton boton--principal" href={`mailto:${site.email}`}>
          {t.escribir}
        </a>
        <a className="boton boton--borde" href={curriculum[idioma]} download>
          {t.descargarCv}
        </a>
      </div>
      <p className="contacto__enlaces">
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <EnlaceExterno href={site.links.linkedin}>LinkedIn</EnlaceExterno>
        <EnlaceExterno href={site.links.github}>GitHub</EnlaceExterno>
      </p>
    </section>
  )
}
