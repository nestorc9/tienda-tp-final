import { useContext } from 'react'
import { CartContext } from '../context/CartContext.js'

// Hook propio para leer el carrito desde cualquier componente
export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart tiene que usarse dentro de <CartProvider>')
  }
  return context
}
