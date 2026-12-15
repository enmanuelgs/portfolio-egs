import { sobre, type Trozo } from '../content/sobre'
import { useTextos } from '../i18n/idioma'

function Parrafo({ trozos }: { trozos: readonly Trozo[] }) {
  return (
    <p>
      {trozos.map((trozo, i) =>
        typeof trozo === 'string' ? trozo : <strong key={i}>{trozo.destacado}</strong>,
      )}
    </p>
  )
}

export function Sobre() {
  const t = useTextos(sobre)
  return (
    <section id="sobre" className="seccion sobre" aria-labelledby="t-sobre">
      <h2 id="t-sobre" className="seccion__titulo seccion__titulo--movil">
        {t.titulo}
      </h2>
      {t.parrafos.map((trozos, i) => (
        <Parrafo key={i} trozos={trozos} />
      ))}
    </section>
  )
}
