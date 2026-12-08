// Bucle for clásico para armar las 5 estrellas (Módulo 2 - Clase 5)
export default function RatingStars({ rating }) {
  const rounded = Math.round(rating)
  const stars = []

  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} className={i <= rounded ? 'star star--full' : 'star'} aria-hidden="true">
        ★
      </span>,
    )
  }

  return (
    <span className="rating" title={`${rating.toFixed(1)} de 5`}>
      {stars}
      <span className="sr-only">Puntaje: {rating.toFixed(1)} de 5</span>
    </span>
  )
}
