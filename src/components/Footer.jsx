export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {year} <strong>Vitrina</strong> · Trabajo práctico final · Stage 1 · Campus GT
        </p>
        <p className="footer__credits">
          Datos de productos:{' '}
          <a href="https://dummyjson.com" target="_blank" rel="noreferrer">
            DummyJSON
          </a>
        </p>
      </div>
    </footer>
  )
}
