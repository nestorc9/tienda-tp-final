import { memo } from 'react'
import { Link } from 'react-router-dom'
import RatingStars from './RatingStars.jsx'
import { formatPrice } from '../utils/format.js'
import { getCategoryName } from '../utils/products.js'

// memo: la tarjeta solo se vuelve a dibujar si cambian sus props.
// Funciona porque onAdd viene de un useCallback (siempre la misma función).
function ProductCard({ product, onAdd }) {
  const { key: stockKey, label: stockLabel } = product.stockStatus
  const soldOut = product.stock === 0

  return (
    <article className="card">
      <Link to={`/productos/${product.id}`} className="card__media">
        {product.hasDiscount && (
          <span className="card__discount">-{Math.round(product.discountPercentage)}%</span>
        )}
        <img src={product.thumbnail} alt={product.title} loading="lazy" width="300" height="300" />
      </Link>

      <div className="card__body">
        <p className="card__category">{getCategoryName(product.category)}</p>
        <h3 className="card__title">
          <Link to={`/productos/${product.id}`}>{product.title}</Link>
        </h3>
        <RatingStars rating={product.rating} />

        <div className="card__prices">
          <span className="price">{formatPrice(product.finalPrice)}</span>
          {product.hasDiscount && <del className="price--old">{formatPrice(product.price)}</del>}
        </div>

        <p className={`stock stock--${stockKey}`}>{stockLabel}</p>
      </div>

      <button
        type="button"
        className="btn btn--primary card__button"
        onClick={() => onAdd(product)}
        disabled={soldOut}
      >
        {soldOut ? 'Sin stock' : 'Agregar al carrito'}
      </button>
    </article>
  )
}

export default memo(ProductCard)
