// Objetos literales y arrays (Módulo 2 - Clases 7 y 8)

// La API devuelve las categorías en inglés: las traducimos con un objeto literal
export const CATEGORY_NAMES = {
  beauty: 'Belleza',
  fragrances: 'Perfumes',
  furniture: 'Muebles',
  groceries: 'Almacén',
  'home-decoration': 'Decoración',
  'kitchen-accessories': 'Cocina',
  laptops: 'Notebooks',
  'mens-shirts': 'Camisas',
  'mens-shoes': 'Calzado de hombre',
  'mens-watches': 'Relojes de hombre',
  'mobile-accessories': 'Accesorios para celular',
  motorcycle: 'Motos',
  'skin-care': 'Cuidado de la piel',
  smartphones: 'Celulares',
  'sports-accessories': 'Deportes',
  sunglasses: 'Anteojos de sol',
  tablets: 'Tablets',
  tops: 'Remeras',
  vehicle: 'Vehículos',
  'womens-bags': 'Carteras',
  'womens-dresses': 'Vestidos',
  'womens-jewellery': 'Joyería',
  'womens-shoes': 'Calzado de mujer',
  'womens-watches': 'Relojes de mujer',
}

export const getCategoryName = (slug, fallback) => CATEGORY_NAMES[slug] ?? fallback ?? slug

// Opciones de orden para el catálogo (array de objetos)
export const SORT_OPTIONS = [
  { value: 'relevancia', label: 'Más relevantes' },
  { value: 'precio-asc', label: 'Menor precio' },
  { value: 'precio-desc', label: 'Mayor precio' },
  { value: 'rating', label: 'Mejor puntuados' },
  { value: 'descuento', label: 'Mayor descuento' },
]

// Callbacks: sort recibe una función que compara dos productos.
// Copiamos el array con [...] para no modificar el original.
export function sortProducts(products, criterion) {
  const copy = [...products]

  switch (criterion) {
    case 'precio-asc':
      return copy.sort((a, b) => a.finalPrice - b.finalPrice)
    case 'precio-desc':
      return copy.sort((a, b) => b.finalPrice - a.finalPrice)
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating)
    case 'descuento':
      return copy.sort((a, b) => b.discountPercentage - a.discountPercentage)
    default:
      return copy
  }
}
