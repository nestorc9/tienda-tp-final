import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import RatingStars from '../components/RatingStars.jsx'
import QuantitySelector from '../components/QuantitySelector.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import { productService } from '../services/ProductService.js'
import { useFetch } from '../hooks/useFetch.js'
import { useCart } from '../hooks/useCart.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { formatDate, formatPrice } from '../utils/format.js'
import { getCategoryName } from '../utils/products.js'

export default function ProductDetail() {
  // useParams lee el :id de la URL /productos/:id (Módulo 3 - Clase 12)
  const { id } = useParams()
  const navigate = useNavigate()

  const fetchProduct = useCallback((signal) => productService.getById(id, signal), [id])
  const { data: product, loading, error, retry } = useFetch(fetchProduct)

  useDocumentTitle(product?.title ?? 'Producto')

  if (loading) {
    return (
      <div className="loader-center" aria-busy="true">
        <span className="spinner" />
        <p className="muted">Cargando producto…</p>
      </div>
    )
  }

  if (error) {
    return error.isNotFound ? (
      <div className="empty-state">
        <p className="empty-state__icon" aria-hidden="true">📦</p>
        <h1>Este producto no existe</h1>
        <p className="muted">Puede que el link esté mal o que el producto ya no esté disponible.</p>
        <Link to="/productos" className="btn btn--primary">
          Ir al catálogo
        </Link>
      </div>
    ) : (
      <ErrorMessage message={error.message} onRetry={retry} />
    )
  }

  return (
    <>
      <button type="button" className="btn btn--ghost back-button" onClick={() => navigate(-1)}>
        ← Volver
      </button>
      {/* key: si cambia el producto, el componente arranca con su estado limpio */}
      <ProductView key={product.id} product={product} />
    </>
  )
}

function ProductView({ product }) {
  const { addItem, items } = useCart()
  const [selectedImage, setSelectedImage] = useState(product.images[0] ?? product.thumbnail)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  // useRef para guardar el id del setTimeout sin provocar renders
  const timeoutRef = useRef(null)

  // Si el componente se desmonta, cancelamos el timeout pendiente
  useEffect(() => () => clearTimeout(timeoutRef.current), [])

  const inCart = items.find((item) => item.id === product.id)?.quantity ?? 0
  const available = product.stock - inCart
  const { key: stockKey, label: stockLabel } = product.stockStatus

  function handleAdd() {
    addItem(product.toCartItem(), quantity)
    setAdded(true)
    setQuantity(1)
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => setAdded(false), 2000)
  }

  return (
    <article className="detail">
      <div className="gallery">
        <div className="gallery__main">
          <img src={selectedImage} alt={product.title} width="600" height="600" />
        </div>
        {product.images.length > 1 && (
          <div className="gallery__thumbs">
            {product.images.map((image, index) => (
              <button
                key={image}
                type="button"
                className={`gallery__thumb ${image === selectedImage ? 'is-active' : ''}`}
                onClick={() => setSelectedImage(image)}
                aria-label={`Ver imagen ${index + 1}`}
              >
                <img src={image} alt="" loading="lazy" width="80" height="80" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="detail__info">
        <nav className="breadcrumb" aria-label="Ruta de navegación">
          <Link to="/productos">Productos</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/productos?categoria=${product.category}`}>
            {getCategoryName(product.category)}
          </Link>
        </nav>

        <h1 className="detail__title">{product.title}</h1>
        <p className="muted">Marca: {product.brand}</p>
        <RatingStars rating={product.rating} />

        <div className="detail__prices">
          <span className="price price--lg">{formatPrice(product.finalPrice)}</span>
          {product.hasDiscount && (
            <>
              <del className="price--old">{formatPrice(product.price)}</del>
              <span className="tag tag--success">{Math.round(product.discountPercentage)}% OFF</span>
            </>
          )}
        </div>

        <p className="detail__description">{product.description}</p>

        <ul className="detail__specs">
          <li className={`stock stock--${stockKey}`}>{stockLabel}</li>
          {product.shippingInformation && <li>🚚 {product.shippingInformation}</li>}
          {product.warrantyInformation && <li>🛡 {product.warrantyInformation}</li>}
        </ul>

        {available > 0 ? (
          <div className="detail__buy">
            <QuantitySelector value={quantity} max={available} onChange={setQuantity} />
            <button type="button" className={`btn btn--primary btn--lg ${added ? 'is-added' : ''}`} onClick={handleAdd}>
              {added ? '✓ ¡Agregado!' : 'Agregar al carrito'}
            </button>
          </div>
        ) : (
          <p className="alert alert--info">
            {product.stock === 0 ? 'Este producto está agotado.' : 'Ya tenés en el carrito todo el stock disponible.'}
          </p>
        )}

        {inCart > 0 && (
          <p className="muted">
            Tenés {inCart} en el carrito · <Link to="/carrito">Ver carrito</Link>
          </p>
        )}
      </div>

      {product.reviews.length > 0 && (
        <section className="reviews" aria-labelledby="titulo-opiniones">
          <h2 id="titulo-opiniones">Opiniones ({product.reviews.length})</h2>
          <ul className="reviews__list">
            {/* La API puede repetir autor y fecha, por eso sumamos el índice a la key */}
            {product.reviews.map((review, index) => (
              <li key={`${index}-${review.reviewerName}`} className="review">
                <div className="review__header">
                  <strong>{review.reviewerName}</strong>
                  <RatingStars rating={review.rating} />
                </div>
                <p>{review.comment}</p>
                <time className="muted" dateTime={review.date}>
                  {formatDate(review.date)}
                </time>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
