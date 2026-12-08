import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import SkeletonGrid from '../components/SkeletonGrid.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import { productService } from '../services/ProductService.js'
import { useFetch } from '../hooks/useFetch.js'
import { useCart } from '../hooks/useCart.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { SORT_OPTIONS, getCategoryName, sortProducts } from '../utils/products.js'
import { pluralize } from '../utils/format.js'

const PAGE_SIZE = 12

export default function Catalog() {
  useDocumentTitle('Productos')
  const { addItem } = useCart()

  // Los filtros viven en la URL (?q=...&categoria=...&orden=...&pagina=...)
  // así se pueden compartir y el botón "atrás" del navegador funciona.
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('q') ?? ''
  const category = searchParams.get('categoria') ?? ''
  const sort = searchParams.get('orden') ?? 'relevancia'
  const page = Number(searchParams.get('pagina') ?? 1)

  const [searchText, setSearchText] = useState(search)

  // useRef: referencia directa al <input> para darle foco con la tecla "/"
  const searchInputRef = useRef(null)

  // Función para actualizar uno o varios filtros a la vez
  const updateParams = useCallback(
    (changes) => {
      setSearchParams((current) => {
        const next = new URLSearchParams(current)
        for (const [key, value] of Object.entries(changes)) {
          if (value) next.set(key, value)
          else next.delete(key)
        }
        return next
      })
    },
    [setSearchParams],
  )

  // Búsqueda con "debounce": espera 400 ms después de que dejás de escribir
  useEffect(() => {
    const trimmed = searchText.trim()
    if (trimmed === search) return
    const timeoutId = setTimeout(() => {
      updateParams({ q: trimmed, categoria: '', pagina: '' })
    }, 400)
    return () => clearTimeout(timeoutId)
  }, [searchText, search, updateParams])

  // Atajo de teclado: "/" enfoca el buscador (eventos del DOM)
  useEffect(() => {
    function handleKeyDown(event) {
      const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName)
      if (event.key === '/' && !typing) {
        event.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Categorías para el <select>
  const fetchCategories = useCallback((signal) => productService.getCategories(signal), [])
  const { data: categories } = useFetch(fetchCategories)

  // Productos: se vuelve a pedir solo cuando cambia algún filtro
  const fetchProducts = useCallback(
    (signal) =>
      productService.getProducts({
        search,
        category,
        limit: PAGE_SIZE,
        skip: (page - 1) * PAGE_SIZE,
        signal,
      }),
    [search, category, page],
  )
  const { data, loading, error, retry } = useFetch(fetchProducts)

  // El orden se aplica en el navegador sobre la página actual
  const products = useMemo(() => sortProducts(data?.products ?? [], sort), [data, sort])
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  const handleAdd = useCallback((product) => addItem(product.toCartItem()), [addItem])

  const clearFilters = () => {
    setSearchText('')
    setSearchParams({})
  }

  const hasFilters = Boolean(search || category || sort !== 'relevancia')

  return (
    <section>
      <header className="page-header">
        <h1>{category ? getCategoryName(category) : 'Todos los productos'}</h1>
        {data && (
          <p className="muted">
            {search && <>Resultados para “{search}” · </>}
            {pluralize(total, 'producto')}
          </p>
        )}
      </header>

      <form className="filters" role="search" onSubmit={(event) => event.preventDefault()}>
        <div className="field filters__search">
          <label htmlFor="buscar">Buscar</label>
          <input
            ref={searchInputRef}
            id="buscar"
            type="search"
            placeholder="Ej: perfume, iphone, mesa…  (atajo: /)"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="categoria">Categoría</label>
          <select
            id="categoria"
            value={category}
            onChange={(event) => {
              setSearchText('')
              updateParams({ categoria: event.target.value, q: '', pagina: '' })
            }}
          >
            <option value="">Todas</option>
            {categories?.map((item) => (
              <option key={item.slug} value={item.slug}>
                {getCategoryName(item.slug, item.name)}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="orden">Ordenar por</label>
          <select
            id="orden"
            value={sort}
            onChange={(event) =>
              updateParams({ orden: event.target.value === 'relevancia' ? '' : event.target.value })
            }
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {hasFilters && (
          <button type="button" className="btn btn--ghost filters__clear" onClick={clearFilters}>
            Limpiar filtros
          </button>
        )}
      </form>

      {loading && <SkeletonGrid count={PAGE_SIZE} />}

      {error && <ErrorMessage message={error.message} onRetry={retry} />}

      {!loading && !error && products.length === 0 && (
        <div className="empty-state">
          <p className="empty-state__icon" aria-hidden="true">🔍</p>
          <h2>No encontramos productos</h2>
          <p className="muted">Probá con otra palabra o limpiá los filtros.</p>
          <button type="button" className="btn btn--primary" onClick={clearFilters}>
            Ver todos los productos
          </button>
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={handleAdd} />
            ))}
          </div>

          {totalPages > 1 && (
            <nav className="pagination" aria-label="Paginación">
              <button
                type="button"
                className="btn btn--ghost"
                disabled={page <= 1}
                onClick={() => updateParams({ pagina: page - 1 > 1 ? String(page - 1) : '' })}
              >
                ← Anterior
              </button>
              <span>
                Página {page} de {totalPages}
              </span>
              <button
                type="button"
                className="btn btn--ghost"
                disabled={page >= totalPages}
                onClick={() => updateParams({ pagina: String(page + 1) })}
              >
                Siguiente →
              </button>
            </nav>
          )}
        </>
      )}
    </section>
  )
}
