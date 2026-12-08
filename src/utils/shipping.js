// Reglas de envío compartidas entre el carrito y el checkout
export const FREE_SHIPPING_FROM = 100
export const SHIPPING_COST = 9.99

// Condicional con operador ternario (Módulo 2 - Clases 3 y 4)
export const getShipping = (subtotal) => (subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST)
