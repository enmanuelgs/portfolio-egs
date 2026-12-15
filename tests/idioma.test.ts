import { describe, expect, it } from 'vitest'
import { idiomaDelDocumento } from '../src/i18n/idioma'

function docCon(lang: string): Document {
  const doc = document.implementation.createHTMLDocument('')
  doc.documentElement.lang = lang
  return doc
}

describe('idiomaDelDocumento', () => {
  it.each([
    ['en', 'en'],
    ['en-US', 'en'],
    ['es', 'es'],
    ['es-DO', 'es'],
    ['', 'es'],
    ['fr', 'es'],
  ])('lang "%s" -> %s', (lang, esperado) => {
    expect(idiomaDelDocumento(docCon(lang))).toBe(esperado)
  })
})
