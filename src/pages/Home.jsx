import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import SkeletonGrid from '../components/SkeletonGrid.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import { productService } from '../services/ProductService.js'
import { useFetch } from '../hooks/useFetch.js'
import { useCart } from '../hooks/useCart.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { getCategoryName } from '../utils/products.js'

const FEATURED_CATEGORIES = ['smartphones', 'laptops', 'fragrances', 'beauty', 'furniture', 'groceries']

const BENEFITS = [
  { icon: '🚚', title: 'Envío gratis', text: 'En compras desde US$ 100.' },
  { icon: '🔒', title: 'Pago seguro', text: 'Tarjeta, transferencia o efectivo.' },
  { icon: '↩', title: 'Cambios fáciles', text: 'Tenés 30 días para devolverlo.' },
]

export default function Home() {
  useDocumentTitle('Inicio')
  const { addItem } = useCart()

  // useCallback: el fetcher no cambia entre renders, así useFetch no repite el pedido
  const fetchTopRated = useCallback((signal) => productService.getTopRated(4, signal), [])
  const { data: products, loading, error, retry } = useFetch(fetchTopRated)

  const handleAdd = useCallback((product) => addItem(product.toCartItem()), [addItem])

  return (
    <>
      <section className="hero">
        <div className="hero__text">
          <p className="hero__eyebrow">Nueva temporada</p>
          <h1>
            Todo lo que buscás, <span className="highlight">en un solo lugar</span>
          </h1>
          <p>
            Tecnología, belleza, hogar y más. Elegí tus productos, armá tu carrito y recibilo en tu
            casa.
          </p>
          <div className="hero__actions">
            <Link to="/productos" className="btn btn--primary btn--lg">
              Ver productos
            </Link>
            <Link to="/productos?orden=descuento" className="btn btn--ghost btn--lg">
              Ofertas
            </Link>
          </div>
        </div>
        <div className="hero__art" aria-hidden="true">
          <div className="hero__shape hero__shape--1" />
          <div className="hero__shape hero__shape--2" />
          <div className="hero__shape hero__shape--3" />
        </div>
      </section>

      <section className="section" aria-labelledby="titulo-categorias">
        <h2 id="titulo-categorias" className="section__title">
          Categorías destacadas
        </h2>
        <ul className="category-grid">
          {FEATURED_CATEGORIES.map((slug) => (
            <li key={slug}>
              <Link to={`/productos?categoria=${slug}`} className="category-tile">
                {getCategoryName(slug)}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="titulo-destacados">
        <div className="section__header">
          <h2 id="titulo-destacados" className="section__title">
            Los mejor puntuados
          </h2>
          <Link to="/productos?orden=rating" className="link-arrow">
            Ver todos
          </Link>
        </div>

        {loading && <SkeletonGrid count={4} />}
        {error && <ErrorMessage message={error.message} onRetry={retry} />}
        {products && (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={handleAdd} />
            ))}
          </div>
        )}
      </section>

      <section className="benefits" aria-label="Beneficios">
        {BENEFITS.map((benefit) => (
          <div key={benefit.title} className="benefit">
            <span className="benefit__icon" aria-hidden="true">
              {benefit.icon}
            </span>
            <div>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  )
}
