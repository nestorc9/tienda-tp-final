import { useCallback, useEffect, useState } from 'react'

// Hook genérico para traer datos de una API con estados de carga y error.
// Recibe una función async (memorizada con useCallback en el componente)
// que obtiene un AbortSignal para cancelar el pedido si el usuario cambia de página.
export function useFetch(fetcher) {
  const [state, setState] = useState({ data: null, loading: true, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setState((previous) => ({ ...previous, loading: true, error: null }))
      try {
        const data = await fetcher(controller.signal)
        setState({ data, loading: false, error: null })
      } catch (error) {
        if (error.name === 'AbortError') return // se canceló a propósito
        setState({ data: null, loading: false, error })
      }
    }

    load()

    // Limpieza del efecto: cancela el fetch pendiente
    return () => controller.abort()
  }, [fetcher, attempt])

  // Permite reintentar desde el botón "Reintentar"
  const retry = useCallback(() => setAttempt((value) => value + 1), [])

  return { ...state, retry }
}
