import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { useTheme } from '../hooks/useTheme.js'

// Array de objetos para generar los links del menú con .map()
const NAV_LINKS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/productos', label: 'Productos' },
  { to: '/carrito', label: 'Carrito' },
]

export default function Header() {
  const { totalItems } = useCart()
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  const isDark = theme === 'dark'
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo__icon" aria-hidden="true">◆</span>
          Vitrina
        </Link>

        <button
          type="button"
          className="header__burger"
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Clase dinámica: "is-open" se agrega o se saca según el estado */}
        <nav id="menu-principal" className={`nav ${menuOpen ? 'is-open' : ''}`} aria-label="Principal">
          <ul className="nav__list">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                {/* NavLink agrega la clase "active" al link de la página actual */}
                <NavLink to={link.to} end={link.end} className="nav__link" onClick={closeMenu}>
                  {link.label}
                  {link.to === '/carrito' && totalItems > 0 && (
                    // key cambia con la cantidad: React recrea el span y se repite la animación
                    <span key={totalItems} className="badge" aria-label={`${totalItems} productos`}>
                      {totalItems}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
          title={isDark ? 'Modo claro' : 'Modo oscuro'}
        >
          <span aria-hidden="true">{isDark ? '☀' : '☾'}</span>
        </button>
      </div>
    </header>
  )
}
