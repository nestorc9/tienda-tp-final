// POO - Clases (Módulo 3 - Clase 15)
// Convierte el objeto "crudo" que devuelve la API en un modelo con
// valores por defecto y métodos útiles para la interfaz.
export class Product {
  constructor(data) {
    this.id = data.id
    this.title = data.title
    this.description = data.description
    this.price = data.price
    this.discountPercentage = data.discountPercentage ?? 0
    this.rating = data.rating ?? 0
    this.stock = data.stock ?? 0
    this.brand = data.brand ?? 'Genérico'
    this.category = data.category
    this.thumbnail = data.thumbnail
    this.images = data.images ?? []
    this.reviews = data.reviews ?? []
    this.warrantyInformation = data.warrantyInformation ?? ''
    this.shippingInformation = data.shippingInformation ?? ''
  }

  // Precio con el descuento aplicado (operadores aritméticos)
  get finalPrice() {
    return Number((this.price * (1 - this.discountPercentage / 100)).toFixed(2))
  }

  get hasDiscount() {
    return this.discountPercentage >= 1
  }

  // Condicionales para clasificar el stock
  get stockStatus() {
    if (this.stock === 0) return { key: 'agotado', label: 'Sin stock' }
    if (this.stock < 10) return { key: 'pocas', label: `¡Quedan ${this.stock}!` }
    return { key: 'disponible', label: 'En stock' }
  }

  // Solo los datos que necesita el carrito
  toCartItem() {
    return {
      id: this.id,
      title: this.title,
      price: this.finalPrice,
      thumbnail: this.thumbnail,
      stock: this.stock,
    }
  }
}
