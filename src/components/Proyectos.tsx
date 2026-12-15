import { site } from '../config/site'
import { proyectos } from '../content/proyectos'
import { useTextos } from '../i18n/idioma'
import { EnlaceExterno } from './EnlaceExterno'

export function Proyectos() {
  const t = useTextos(proyectos)
  return (
    <section id="proyectos" className="seccion" aria-labelledby="t-proyectos">
      <h2 id="t-proyectos" className="seccion__titulo">
        {t.titulo}
      </h2>
      <ul className="tarjetas">
        {t.destacados.map((p) => (
          <li key={p.nombre} className="tarjeta tarjeta--proyecto">
            <img className="tarjeta__imagen" src={p.imagen.src} alt={p.imagen.alt} width="800" height="500" loading="lazy" />
            <div>
              <h3 className="tarjeta__titulo">{p.nombre}</h3>
              <p className="tarjeta__texto">{p.descripcion}</p>
              {p.enlaces.length > 0 && (
                <p className="tarjeta__enlaces">
                  {p.enlaces.map((e) => (
                    <EnlaceExterno key={e.href} href={e.href}>
                      {e.texto} <span aria-hidden="true">↗</span>
                    </EnlaceExterno>
                  ))}
                </p>
              )}
              {p.nota && <p className="tarjeta__nota">{p.nota}</p>}
            </div>
          </li>
        ))}
      </ul>

      <h3 className="seccion__subtitulo">{t.otrosTitulo}</h3>
      <ul className="otros">
        {t.otros.map((o) => (
          <li key={o.nombre} className="otro">
            <p className="otro__nombre">
              {o.href ? <EnlaceExterno href={o.href}>{o.nombre}</EnlaceExterno> : o.nombre}
            </p>
            <p className="otro__texto">{o.descripcion}</p>
          </li>
        ))}
        <li className="otro otro--github">
          <EnlaceExterno href={site.links.github}>
            {t.verGithub} <span aria-hidden="true">→</span>
          </EnlaceExterno>
        </li>
      </ul>
    </section>
  )
}
