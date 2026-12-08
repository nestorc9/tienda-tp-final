// Selector de cantidad reutilizable (detalle de producto y carrito)
export default function QuantitySelector({ value, max, onChange, label = 'Cantidad' }) {
  return (
    <div className="qty" role="group" aria-label={label}>
      <button
        type="button"
        className="qty__btn"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label="Restar uno"
      >
        −
      </button>
      <output className="qty__value" aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        className="qty__btn"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Sumar uno"
      >
        +
      </button>
    </div>
  )
}
