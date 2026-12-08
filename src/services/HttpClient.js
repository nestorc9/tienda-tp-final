import { HttpError } from '../models/HttpError.js'

// Clase base para hablar con cualquier API HTTP.
// Temas: POO, async/await, fetch GET y POST, try/catch, HTTP
// (Módulo 3 - Clases 14 a 20)
export class HttpClient {
  #baseUrl // propiedad privada: solo se usa dentro de la clase

  constructor(baseUrl) {
    this.#baseUrl = baseUrl
  }

  async request(path, options = {}) {
    let response

    try {
      response = await fetch(`${this.#baseUrl}${path}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
      })
    } catch (error) {
      // Si el componente canceló el pedido, dejamos pasar el error tal cual
      if (error.name === 'AbortError') throw error
      // Cualquier otro error acá es de red (sin internet, CORS, etc.)
      throw new HttpError(0, 'No pudimos conectarnos con el servidor. Revisá tu conexión a internet.')
    }

    // response.ok es true para los códigos 200 a 299
    if (!response.ok) {
      throw new HttpError(response.status, HttpClient.messageFor(response.status))
    }

    return response.json()
  }

  get(path, options = {}) {
    return this.request(path, { ...options, method: 'GET' })
  }

  post(path, body) {
    return this.request(path, { method: 'POST', body: JSON.stringify(body) })
  }

  // Método estático: se llama desde la clase, sin crear una instancia
  static messageFor(status) {
    if (status === 404) return 'No encontramos lo que buscabas.'
    if (status >= 500) return 'El servidor tuvo un problema. Probá de nuevo en un rato.'
    return `La solicitud falló (código ${status}).`
  }
}
