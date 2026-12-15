import { Contacto } from './components/Contacto'
import { Experiencia } from './components/Experiencia'
import { Formacion } from './components/Formacion'
import { Panel } from './components/Panel'
import { Proyectos } from './components/Proyectos'
import { Sobre } from './components/Sobre'
import { contacto } from './content/contacto'
import { panel } from './content/panel'
import { EnlaceExterno } from './components/EnlaceExterno'
import { site } from './config/site'
import { useIdioma, useTextos } from './i18n/idioma'

export default function App() {
  const t = useTextos(panel)
  const c = useTextos(contacto)
  const idioma = useIdioma()
  return (
    <>
      <a className="saltar" href="#contenido">
        {t.saltar}
      </a>
      <div className="layout">
        <Panel />
        <main id="contenido" className="contenido" tabIndex={-1}>
          <Sobre />
          <Experiencia />
          <Proyectos />
          <Formacion />
          <Contacto />
          <footer className="pie">
            <p>{c.pie}</p>
            <p>
              {c.independiente} <EnlaceExterno href={site.links.independiente[idioma]}>eguerrero.dev</EnlaceExterno>
            </p>
          </footer>
        </main>
      </div>
    </>
  )
}
