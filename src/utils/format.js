// Funciones puras y arrow functions (Módulo 2 - Clases 6 y 9)

const priceFormatter = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'USD',
})

export const formatPrice = (value) => priceFormatter.format(value)

export const formatDate = (isoDate) =>
  new Date(isoDate).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

// Pluralización simple con operador ternario
export const pluralize = (count, singular, plural = `${singular}s`) =>
  `${count} ${count === 1 ? singular : plural}`
