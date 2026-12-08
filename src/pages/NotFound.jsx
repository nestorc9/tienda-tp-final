import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function NotFound() {
  useDocumentTitle('Página no encontrada')

  return (
    <div className="empty-state not-found">
      <p className="not-found__code">404</p>
      <h1>Esta página no existe</h1>
      <p className="muted">Revisá la dirección o volvé al inicio.</p>
      <Link to="/" className="btn btn--primary">
        Volver al inicio
      </Link>
    </div>
  )
}
