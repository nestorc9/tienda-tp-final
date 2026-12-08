import { HttpClient } from './HttpClient.js'
import { API_URL } from './ProductService.js'

// Otra clase que hereda de HttpClient, en este caso para enviar pedidos.
export class OrderService extends HttpClient {
  constructor() {
    super(API_URL)
  }

  // Fetch con método POST (Módulo 3 - Clase 19)
  // DummyJSON simula la creación del carrito y devuelve el pedido con un id.
  async createOrder(customer, items) {
    const body = {
      userId: 1,
      products: items.map(({ id, quantity }) => ({ id, quantity })),
    }

    const cart = await this.post('/carts/add', body)

    return {
      orderId: cart.id,
      customerName: customer.name,
      email: customer.email,
      total: cart.discountedTotal,
      totalQuantity: cart.totalQuantity,
      createdAt: new Date().toISOString(),
    }
  }
}

export const orderService = new OrderService()
