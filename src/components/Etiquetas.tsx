interface Props {
  items: readonly string[]
  etiqueta?: string
  variante?: 'royal' | 'clara'
}

/** Lista de etiquetas (tecnologias). Sobre royal van en royal claro; sobre blanco, en tinte. */
export function Etiquetas({ items, etiqueta, variante = 'clara' }: Props) {
  return (
    <ul className={`etiquetas etiquetas--${variante}`} aria-label={etiqueta}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
