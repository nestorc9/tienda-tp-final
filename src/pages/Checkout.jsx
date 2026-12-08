import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { orderService } from '../services/OrderService.js'
import { useCart } from '../hooks/useCart.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { formatPrice } from '../utils/format.js'
import { getShipping } from '../utils/shipping.js'

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  zip: '',
  payment: 'tarjeta',
  notes: '',
  terms: false,
}

const PAYMENT_METHODS = [
  { value: 'tarjeta', label: 'Tarjeta de crédito o débito' },
  { value: 'transferencia', label: 'Transferencia bancaria' },
  { value: 'efectivo', label: 'Efectivo al recibir' },
]

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Validación con condicionales: devuelve un objeto { campo: 'mensaje de error' }
function validate(form) {
  const errors = {}
  if (form.name.trim().length < 3) errors.name = 'Ingresá tu nombre completo.'
  if (!EMAIL_REGEX.test(form.email)) errors.email = 'Ingresá un email válido.'
  if (form.phone && !/^[\d\s+-]{8,}$/.test(form.phone)) errors.phone = 'Revisá el teléfono.'
  if (form.address.trim().length < 5) errors.address = 'Ingresá la dirección de entrega.'
  if (!form.city.trim()) errors.city = 'Ingresá la ciudad.'
  if (!/^[A-Za-z]?\d{4}[A-Za-z]{0,3}$/.test(form.zip.trim())) errors.zip = 'Código postal inválido (ej: 1414 o C1414ABC).'
  if (!form.terms) errors.terms = 'Tenés que aceptar los términos.'
  return errors
}

export default function Checkout() {
  useDocumentTitle('Finalizar compra')
  const navigate = useNavigate()
  const { items, totalPrice, clearCart } = useCart()

  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  // useRef apuntando al <form> para buscar y enfocar el primer campo con error
  const formRef = useRef(null)

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state__icon" aria-hidden="true">🧾</p>
        <h1>No hay nada para pagar</h1>
        <p className="muted">Agregá productos al carrito para finalizar la compra.</p>
        <Link to="/productos" className="btn btn--primary">
          Ver productos
        </Link>
      </div>
    )
  }

  const shipping = getShipping(totalPrice)

  // Un solo handler para todos los inputs (usa el atributo name del input)
  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    // Si el campo tenía error, lo borramos mientras el usuario corrige
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitError('')

    const validationErrors = validate(form)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      // Esperamos al próximo frame para que React marque los campos y después enfocamos
      requestAnimationFrame(() => {
        formRef.current?.querySelector('[aria-invalid="true"]')?.focus()
      })
      return
    }

    // async/await + try/catch/finally para el POST (Módulo 3 - Clases 17 a 19)
    try {
      setSubmitting(true)
      const order = await orderService.createOrder(form, items)
      clearCart()
      navigate('/pedido-confirmado', { replace: true, state: { order } })
    } catch (error) {
      setSubmitError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  // Props comunes de cada campo de texto
  const fieldProps = (name) => ({
    id: name,
    name,
    value: form[name],
    onChange: handleChange,
    'aria-invalid': errors[name] ? 'true' : 'false',
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  const fieldError = (name) =>
    errors[name] ? (
      <p id={`${name}-error`} className="field__error">
        {errors[name]}
      </p>
    ) : null

  return (
    <section>
      <header className="page-header">
        <h1>Finalizar compra</h1>
        <p className="muted">Completá tus datos para recibir el pedido.</p>
      </header>

      <div className="checkout">
        <form ref={formRef} className="form" onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend>Datos de contacto</legend>
            <div className="field">
              <label htmlFor="name">Nombre y apellido *</label>
              <input type="text" autoComplete="name" required {...fieldProps('name')} />
              {fieldError('name')}
            </div>
            <div className="form__row">
              <div className="field">
                <label htmlFor="email">Email *</label>
                <input type="email" autoComplete="email" required placeholder="vos@ejemplo.com" {...fieldProps('email')} />
                {fieldError('email')}
              </div>
              <div className="field">
                <label htmlFor="phone">Teléfono</label>
                <input type="tel" autoComplete="tel" placeholder="11 2345-6789" {...fieldProps('phone')} />
                {fieldError('phone')}
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Entrega</legend>
            <div className="field">
              <label htmlFor="address">Dirección *</label>
              <input type="text" autoComplete="street-address" required placeholder="Calle 123, piso, depto" {...fieldProps('address')} />
              {fieldError('address')}
            </div>
            <div className="form__row">
              <div className="field">
                <label htmlFor="city">Ciudad *</label>
                <input type="text" autoComplete="address-level2" required {...fieldProps('city')} />
                {fieldError('city')}
              </div>
              <div className="field">
                <label htmlFor="zip">Código postal *</label>
                <input type="text" autoComplete="postal-code" required inputMode="text" {...fieldProps('zip')} />
                {fieldError('zip')}
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Forma de pago</legend>
            <div className="radio-group">
              {PAYMENT_METHODS.map((method) => (
                <label key={method.value} className="radio">
                  <input
                    type="radio"
                    name="payment"
                    value={method.value}
                    checked={form.payment === method.value}
                    onChange={handleChange}
                  />
                  {method.label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor="notes">Notas para la entrega (opcional)</label>
            <textarea id="notes" name="notes" rows="3" maxLength="300" value={form.notes} onChange={handleChange} placeholder="Ej: tocar timbre B" />
            <small className="muted">{form.notes.length}/300</small>
          </div>

          <div className="field">
            <label className="checkbox">
              <input
                type="checkbox"
                id="terms"
                name="terms"
                checked={form.terms}
                onChange={handleChange}
                aria-invalid={errors.terms ? 'true' : 'false'}
                aria-describedby={errors.terms ? 'terms-error' : undefined}
              />
              Acepto los términos y condiciones *
            </label>
            {fieldError('terms')}
          </div>

          {submitError && (
            <div className="alert alert--error" role="alert">
              No pudimos confirmar tu pedido: {submitError}
            </div>
          )}

          <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={submitting}>
            {submitting ? (
              <>
                <span className="spinner spinner--sm" aria-hidden="true" /> Enviando pedido…
              </>
            ) : (
              `Confirmar pedido · ${formatPrice(totalPrice + shipping)}`
            )}
          </button>
        </form>

        <aside className="summary" aria-label="Tu pedido">
          <h2>Tu pedido</h2>
          <ul className="summary__items">
            {items.map((item) => (
              <li key={item.id}>
                <span>
                  {item.quantity} × {item.title}
                </span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl>
            <div>
              <dt>Envío</dt>
              <dd>{shipping === 0 ? 'Gratis' : formatPrice(shipping)}</dd>
            </div>
            <div className="summary__total">
              <dt>Total</dt>
              <dd>{formatPrice(totalPrice + shipping)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  )
}
