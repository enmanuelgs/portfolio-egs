import { formacion } from '../content/formacion'
import { useTextos } from '../i18n/idioma'

export function Formacion() {
  const t = useTextos(formacion)
  return (
    <section id="formacion" className="seccion" aria-labelledby="t-formacion">
      <h2 id="t-formacion" className="seccion__titulo">
        {t.titulo}
      </h2>
      <ul className="tarjetas">
        {t.titulos.map((ti) => (
          <li key={ti.nombre} className="tarjeta">
            <p className="tarjeta__fechas">{ti.fechas}</p>
            <div>
              <h3 className="tarjeta__titulo">{ti.nombre}</h3>
              <p className="tarjeta__texto">{ti.institucion}</p>
              <p className="tarjeta__merito">{ti.merito}</p>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="seccion__subtitulo">{t.continuaTitulo}</h3>
      <ul className="cursos">
        {t.cursos.map((c) => (
          <li key={c.nombre} className="curso">
            <span className="curso__fechas">{c.fechas}</span>
            <span>
              <strong>{c.nombre}</strong> · {c.institucion}
            </span>
          </li>
        ))}
      </ul>
      <p className="idiomas">
        <strong>{t.idiomasEtiqueta}:</strong> {t.idiomas}
      </p>
    </section>
  )
}
