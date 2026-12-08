import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'

// Layout compartido: header y footer fijos, y la página actual
// se dibuja dentro de <Outlet /> (Módulo 3 - Clase 13)
export default function Layout() {
  const { pathname } = useLocation()

  // Al cambiar de página volvemos arriba de todo
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return (
    <div className="app">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" className="container main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
