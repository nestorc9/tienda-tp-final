import { Link } from 'react-router-dom'
import QuantitySelector from '../components/QuantitySelector.jsx'
import { useCart } from '../hooks/useCart.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { formatPrice, pluralize } from '../utils/format.js'
import { FREE_SHIPPING_FROM, getShipping } from '../utils/shipping.js'

export default function Cart() {
  useDocumentTitle('Carrito')
  const { items, totalItems, totalPrice, updateQuantity, removeItem, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state__icon" aria-hidden="true">🛒</p>
        <h1>Tu carrito está vacío</h1>
        <p className="muted">Todavía no agregaste productos.</p>
        <Link to="/productos" className="btn btn--primary">
          Ir a comprar
        </Link>
      </div>
    )
  }

  const shipping = getShipping(totalPrice)
  const missingForFreeShipping = FREE_SHIPPING_FROM - totalPrice

  return (
    <section>
      <header className="page-header">
        <h1>Tu carrito</h1>
        <p className="muted">{pluralize(totalItems, 'producto')}</p>
      </header>

      <div className="cart">
        <ul className="cart__list">
          {items.map((item) => (
            <li key={item.id} className="cart-item">
              <img src={item.thumbnail} alt="" width="96" height="96" />
              <div className="cart-item__info">
                <Link to={`/productos/${item.id}`} className="cart-item__title">
                  {item.title}
                </Link>
                <span className="muted">{formatPrice(item.price)} c/u</span>
              </div>
              <QuantitySelector
                value={item.quantity}
                max={item.stock}
                onChange={(quantity) => updateQuantity(item.id, quantity)}
                label={`Cantidad de ${item.title}`}
              />
              <strong className="cart-item__subtotal">{formatPrice(item.price * item.quantity)}</strong>
              <button
                type="button"
                className="icon-button"
                onClick={() => removeItem(item.id)}
                aria-label={`Quitar ${item.title} del carrito`}
                title="Quitar"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        <aside className="summary" aria-label="Resumen de compra">
          <h2>Resumen</h2>
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd>{formatPrice(totalPrice)}</dd>
            </div>
            <div>
              <dt>Envío</dt>
              <dd>{shipping === 0 ? <span className="tag tag--success">Gratis</span> : formatPrice(shipping)}</dd>
            </div>
            <div className="summary__total">
              <dt>Total</dt>
              <dd>{formatPrice(totalPrice + shipping)}</dd>
            </div>
          </dl>

          {missingForFreeShipping > 0 && (
            <p className="summary__hint">
              Sumá {formatPrice(missingForFreeShipping)} más y el envío es gratis.
            </p>
          )}

          <Link to="/checkout" className="btn btn--primary btn--block btn--lg">
            Finalizar compra
          </Link>
          <button type="button" className="btn btn--ghost btn--block" onClick={clearCart}>
            Vaciar carrito
          </button>
        </aside>
      </div>
    </section>
  )
}
