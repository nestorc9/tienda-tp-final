// POO - Herencia (Módulo 3 - Clases 15 y 16)
// HttpError hereda de la clase nativa Error y le agrega el código HTTP.
export class HttpError extends Error {
  constructor(status, message) {
    super(message) // llama al constructor de Error
    this.name = 'HttpError'
    this.status = status
  }

  // getter: se usa como propiedad (error.isNotFound), no como función
  get isNotFound() {
    return this.status === 404
  }
}
