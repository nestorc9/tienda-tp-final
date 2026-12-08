import { HttpClient } from './HttpClient.js'
import { Product } from '../models/Product.js'

export const API_URL = 'https://dummyjson.com'

// Herencia: ProductService "es un" HttpClient y suma métodos
// específicos para los productos de la tienda.
export class ProductService extends HttpClient {
  constructor() {
    super(API_URL) // llama al constructor de HttpClient
  }

  async getProducts({ search = '', category = '', limit = 12, skip = 0, signal } = {}) {
    const pagination = `limit=${limit}&skip=${skip}`
    let path

    if (search) {
      path = `/products/search?q=${encodeURIComponent(search)}&${pagination}`
    } else if (category) {
      path = `/products/category/${encodeURIComponent(category)}?${pagination}`
    } else {
      path = `/products?${pagination}`
    }

    const data = await this.get(path, { signal })
    return {
      products: data.products.map((item) => new Product(item)),
      total: data.total,
    }
  }

  async getById(id, signal) {
    const data = await this.get(`/products/${id}`, { signal })
    return new Product(data)
  }

  async getTopRated(limit = 4, signal) {
    const data = await this.get(`/products?sortBy=rating&order=desc&limit=${limit}`, { signal })
    return data.products.map((item) => new Product(item))
  }

  getCategories(signal) {
    return this.get('/products/categories', { signal })
  }
}

// Una sola instancia compartida por toda la app
export const productService = new ProductService()
