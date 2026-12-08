import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './CartContext.js'

const STORAGE_KEY = 'vitrina-carrito'

// Leemos el carrito guardado. Si el JSON está roto, arrancamos vacío.
function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  // Pasar una función a useState hace que loadCart se ejecute una sola vez
  const [items, setItems] = useState(loadCart)

  // Cada vez que cambia el carrito lo guardamos en localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  // useCallback: las funciones mantienen la misma referencia entre renders,
  // así los componentes que las reciben no se vuelven a dibujar de más.
  const addItem = useCallback((product, quantity = 1) => {
    setItems((current) => {
      const existing = current.find((item) => item.id === product.id)

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, item.stock) }
            : item,
        )
      }

      return [...current, { ...product, quantity: Math.min(quantity, product.stock) }]
    })
  }, [])

  const removeItem = useCallback((id) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }, [])

  const updateQuantity = useCallback((id, quantity) => {
    setItems((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.min(quantity, item.stock) } : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  // Bucle for...of para calcular los totales (Módulo 2 - Clase 5)
  const totals = useMemo(() => {
    let count = 0
    let price = 0
    for (const item of items) {
      count += item.quantity
      price += item.price * item.quantity
    }
    return { count, price }
  }, [items])

  const value = useMemo(
    () => ({
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalItems: totals.count,
      totalPrice: totals.price,
    }),
    [items, addItem, removeItem, updateQuantity, clearCart, totals],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
