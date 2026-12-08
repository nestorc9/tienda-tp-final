import { Link, Navigate, useLocation } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { formatDate, formatPrice } from '../utils/format.js'

export default function OrderSuccess() {
  useDocumentTitle('Pedido confirmado')
  // El checkout nos pasa el pedido con navigate(..., { state: { order } })
  const { state } = useLocation()
  const order = state?.order

  // Si alguien entra directo a esta URL sin hacer un pedido, lo mandamos al inicio
  if (!order) return <Navigate to="/" replace />

  return (
    <section className="success">
      <div className="success__check" aria-hidden="true">
        ✓
      </div>
      <h1>¡Gracias por tu compra, {order.customerName.split(' ')[0]}!</h1>
      <p className="muted">
        Te enviamos la confirmación a <strong>{order.email}</strong>.
      </p>

      <dl className="success__details">
        <div>
          <dt>N° de pedido</dt>
          <dd>#{order.orderId}</dd>
        </div>
        <div>
          <dt>Fecha</dt>
          <dd>{formatDate(order.createdAt)}</dd>
        </div>
        <div>
          <dt>Productos</dt>
          <dd>{order.totalQuantity}</dd>
        </div>
        <div>
          <dt>Total confirmado por la API</dt>
          <dd>{formatPrice(order.total)}</dd>
        </div>
      </dl>

      <Link to="/productos" className="btn btn--primary btn--lg">
        Seguir comprando
      </Link>
    </section>
  )
}
