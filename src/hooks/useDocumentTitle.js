import { useEffect } from 'react'

// Cambia el <title> de la pestaña según la página (SEO + manipulación del DOM)
export function useDocumentTitle(title) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title ? `${title} · Vitrina` : 'Vitrina · Tienda online'
    return () => {
      document.title = previousTitle
    }
  }, [title])
}
