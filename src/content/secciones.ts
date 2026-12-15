/** Secciones de la columna derecha, en orden. El menu del panel y el resaltado de la seccion visible salen de aqui. */
export const SECCIONES = ['sobre', 'experiencia', 'proyectos', 'formacion', 'contacto'] as const
export type Seccion = (typeof SECCIONES)[number]
