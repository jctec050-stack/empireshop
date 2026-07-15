import { useMemo } from 'react'
import {
  favorites,
  heroAccessoryBanner,
  highlights,
  paymentMethods,
  promos,
} from './data/catalog'

const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
})

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Empire Shop inicio">
      <span className="brand__mark" aria-hidden="true">
        <span />
      </span>
      <span className="brand__text">
        <strong>Empire Shop</strong>
        <small>Perfumes, tech y regalos</small>
      </span>
    </a>
  )
}

function Header() {
  return (
    <header className="site-header" id="top">
      <div className="container nav-shell">
        <Brand />

        <nav className="nav-links" aria-label="Principal">
          <a href="#destacados">Inicio</a>
          <a href="#destacados">Perfumes</a>
          <a href="#favoritos">Electronicos</a>
          <a href="#favoritos">Celulares</a>
          <a href="#footer">Contacto</a>
        </nav>

        <div className="nav-actions">
          <label className="searchbox" htmlFor="search">
            <input id="search" type="search" placeholder="Buscar..." />
            <span aria-hidden="true">⌕</span>
          </label>
          <button className="icon-button" type="button" aria-label="Favoritos">
            ♡
          </button>
          <button className="icon-button" type="button" aria-label="Carrito">
            🛍
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero__overlay">
        <div className="hero__banner">
          <img src={heroAccessoryBanner} alt="Banner de accesorios premium" />
        </div>
      </div>
    </section>
  )
}

function SectionHeader({ title, linkText, accent = 'gold', id }) {
  return (
    <div className={`section-header section-header--${accent}`} id={id}>
      <h3>{title}</h3>
      <a href="#catalogo">{linkText}</a>
    </div>
  )
}

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        {product.discount ? <span className="discount-badge">-{product.discount}%</span> : null}
        <img src={product.image} alt={product.name} className="product-card__image" loading="lazy" />
      </div>

      <div className="product-card__content">
        <span className="product-card__code">cod. {product.code}</span>
        <h4>{product.name}</h4>
        <p>{product.category}</p>

        <div className="product-card__price">
          {product.originalPrice ? <small>{money.format(product.originalPrice)}</small> : null}
          <strong>{money.format(product.price)}</strong>
        </div>
      </div>
    </article>
  )
}

function ProductSection({ title, linkText, products, accent, id }) {
  return (
    <section className="product-section" id={id}>
      <div className="container">
        <SectionHeader title={title} linkText={linkText} accent={accent} />
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const year = useMemo(() => new Date().getFullYear(), [])

  return (
    <footer className="site-footer" id="footer">
      <div className="container footer-grid">
        <div>
          <Brand />
          <ul className="footer-links">
            <li>
              <a href="#top">Inicio</a>
            </li>
            <li>
              <a href="#catalogo">Categorias</a>
            </li>
            <li>
              <a href="#footer">Garantia</a>
            </li>
          </ul>
        </div>

        <div>
          <h4>Formas de pago</h4>
          <div className="payment-grid">
            {paymentMethods.map((method) => (
              <div key={method} className="payment-card">
                {method}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4>Sobre Empire Shop</h4>
          <ul className="footer-links">
            <li>
              <a href="#catalogo">Ver catalogo completo</a>
            </li>
            <li>
              <a href="#destacados">Lista de precios</a>
            </li>
            <li>
              <a href="#favoritos">Sobre nosotros</a>
            </li>
            <li>
              <a href="#footer">Habla con nosotros</a>
            </li>
          </ul>
        </div>

        <div>
          <h4>Redes sociales</h4>
          <div className="social-links">
            <a href="/" onClick={(event) => event.preventDefault()}>
              Instagram
            </a>
            <a href="/" onClick={(event) => event.preventDefault()}>
              WhatsApp
            </a>
            <a href="/" onClick={(event) => event.preventDefault()}>
              Donde estamos
            </a>
          </div>
          <div className="map-card">
            <span>Maps</span>
            <p>Ubicacion de ejemplo para mostrar el punto de venta fisico.</p>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <small>{year} Empire Shop PY. Todos los derechos reservados.</small>
        <small>
          Desarrollado por{' '}
          <a href="https://portafolionexabyte.vercel.app/" target="_blank" rel="noreferrer">
            Nexabyte
          </a>
        </small>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Hero />
        <ProductSection
          id="destacados"
          title="Destacados"
          linkText="Ver todos"
          products={highlights}
          accent="gold"
        />
        <ProductSection
          id="ofertas"
          title="Descuentos imperdibles"
          linkText="Ver todas"
          products={promos}
          accent="red"
        />
        <ProductSection
          id="favoritos"
          title="Los favoritos"
          linkText="Ver catalogo"
          products={favorites}
          accent="gold"
        />
        <section className="catalog-cta">
          <a className="button button--light" href="#catalogo">
            Ver todo el catalogo
          </a>
        </section>
      </main>
      <Footer />
    </div>
  )
}
