import { Contacto } from './components/Contacto'
import { Experiencia } from './components/Experiencia'
import { Formacion } from './components/Formacion'
import { Panel } from './components/Panel'
import { Proyectos } from './components/Proyectos'
import { Sobre } from './components/Sobre'
import { contacto } from './content/contacto'
import { panel } from './content/panel'
import { useTextos } from './i18n/idioma'

export default function App() {
  const t = useTextos(panel)
  const c = useTextos(contacto)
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
          </footer>
        </main>
      </div>
    </>
  )
}
