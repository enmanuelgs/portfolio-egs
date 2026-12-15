import { curriculum } from '../config/site'
import { experiencia, type Logo } from '../content/experiencia'
import { useIdioma, useTextos } from '../i18n/idioma'
import { Etiquetas } from './Etiquetas'

function LogoInstitucion({ logo }: { logo?: Logo }) {
  if (!logo) return null
  return (
    <span className={`logo-inst logo-inst--${logo.fondo}`}>
      <img src={logo.src} alt={logo.alt} width="104" height="55" loading="lazy" />
    </span>
  )
}

export function Experiencia() {
  const idioma = useIdioma()
  const t = useTextos(experiencia)
  return (
    <section id="experiencia" className="seccion" aria-labelledby="t-experiencia">
      <h2 id="t-experiencia" className="seccion__titulo">
        {t.titulo}
      </h2>
      <ol className="tarjetas">
        {t.puestos.map((p) => (
          <li key={`${p.lugar}-${p.fechas}`} className="tarjeta">
            <div className="tarjeta__lado">
              <p className="tarjeta__fechas">{p.fechas}</p>
              <LogoInstitucion logo={p.logo} />
            </div>
            <div>
              <h3 className="tarjeta__titulo">{p.cargo}</h3>
              <p className="tarjeta__lugar">{p.lugar}</p>
              <p className="tarjeta__texto">{p.descripcion}</p>
              <Etiquetas items={p.etiquetas} />
            </div>
          </li>
        ))}
      </ol>
      <a className="enlace-flecha" href={curriculum[idioma]} download>
        {t.verCv} <span aria-hidden="true">→</span>
      </a>
    </section>
  )
}
