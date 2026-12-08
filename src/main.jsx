import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeProvider.jsx'
import { CartProvider } from './context/CartProvider.jsx'
import App from './App.jsx'
import './index.css'
import './App.css'

// Los Providers envuelven toda la app para que cualquier componente
// pueda leer el tema y el carrito con useContext (Módulo 3 - Clase 7)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
