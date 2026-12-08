// Estado de error con botón para reintentar
export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="alert alert--error" role="alert">
      <p>
        <strong>¡Ups!</strong> {message ?? 'Algo salió mal.'}
      </p>
      {onRetry && (
        <button type="button" className="btn btn--ghost" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  )
}
