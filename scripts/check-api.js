// Script de Node.js (Módulo 3 - Clases 1 a 3)
// Se corre con:  npm run check:api
// Reutiliza las MISMAS clases que usa React (export/import con ES Modules)
// para comprobar que la API responde antes de levantar la app.
import { productService } from '../src/services/ProductService.js'

const start = performance.now()

try {
  const { products, total } = await productService.getProducts({ limit: 5 })
  const categories = await productService.getCategories()
  const ms = Math.round(performance.now() - start)

  console.log(`✔ La API respondió en ${ms} ms`)
  console.log(`  ${total} productos y ${categories.length} categorías disponibles\n`)
  console.log('  Primeros productos:')
  for (const product of products) {
    console.log(`   - ${product.title}: US$ ${product.finalPrice}`)
  }
} catch (error) {
  console.error(`✖ No se pudo conectar con la API: ${error.message}`)
  process.exitCode = 1
}
