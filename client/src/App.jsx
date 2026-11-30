import { useState } from 'react';
import './App.css';
import { FloatingWidgets } from './components/FloatingWidgets';
import {
  BENEFITS,
  GOOGLE_MAPS_SHARE_URL,
  HERO_SLIDES,
  REAL_WORKS,
  REVIEWS,
  SERVICES,
  buildWhatsAppUrl,
} from './data/siteData';

const GOOGLE_MAPS_LINK = GOOGLE_MAPS_SHARE_URL;
const GOOGLE_MAPS_EMBED =
  'https://maps.google.com/maps?q=Av.%20Cobo%20601,%20Buenos%20Aires&t=&z=16&ie=UTF8&iwloc=&output=embed';

function App() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const currentSlide = HERO_SLIDES[slideIndex];

  const handleCloseMenu = () => setMenuOpen(false);

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const progressPercent = ((slideIndex + 1) / HERO_SLIDES.length) * 100;

  return (
    <div className="page-shell">
      {/* HERO SHOWCASE ESTILO FIGMA */}
      <div className="hero-outer">
        <div className="hero-glow hero-glow-top" aria-hidden="true" />
        <div className="hero-glow hero-glow-bottom" aria-hidden="true" />

        <header className="hero-frame">
          <nav className="navbar" aria-label="Navegación principal">
            <div className="navbar-top">
              <a href="#inicio" className="brand-logo" onClick={handleCloseMenu}>
                <img
                  src="./logo-gm.svg"
                  alt=""
                  className="brand-logo-svg"
                  aria-hidden="true"
                />
                <span>GM MOTOS</span>
              </a>

              <button
                type="button"
                className="nav-toggle"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="main-nav-links"
                aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              >
                <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
                <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
              </button>
            </div>

            <ul
              id="main-nav-links"
              className={`nav-links ${menuOpen ? 'is-open' : ''}`}
            >
              <li>
                <a href="#beneficios" onClick={handleCloseMenu}>
                  TALLER
                </a>
              </li>
              <li>
                <a href="#servicios" onClick={handleCloseMenu}>
                  SERVICIOS
                </a>
              </li>
              <li>
                <a href="#trabajos" onClick={handleCloseMenu}>
                  TRABAJOS
                </a>
              </li>
              <li>
                <a href="#contacto" onClick={handleCloseMenu}>
                  UBICACIÓN
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl('Hola GM Motos, quiero reservar un turno para mi moto.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-cta"
                  onClick={handleCloseMenu}
                >
                  RESERVAR
                </a>
              </li>
            </ul>
          </nav>

          <div className="hero-body" id="inicio">
            <div className="hero-visual">
              <span className="hero-outline-text" aria-hidden="true">
                {currentSlide.outlineText}
              </span>

              {/* Sello circular rotado estilo Montblanc */}
              <svg
                className="circular-stamp"
                viewBox="0 0 120 120"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="stampCircle"
                    d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                  />
                </defs>
                <text
                  fill="#A75B12"
                  fontSize="9.5"
                  fontWeight="700"
                  letterSpacing="3.2"
                >
                  <textPath href="#stampCircle">
                    GM MOTOS • TALLER ESPECIALIZADO •
                  </textPath>
                </text>
              </svg>

              <div className="hero-headline-group">
                <p className="hero-eyebrow">{currentSlide.eyebrow}</p>
                <h1 className="hero-title">{currentSlide.title}</h1>
                <p className="hero-subtitle">{currentSlide.subtitle}</p>

                <div className="hero-actions">
                  <a
                    href={buildWhatsAppUrl('Hola GM Motos, quiero reservar un turno para mi moto.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Reservá tu turno
                  </a>
                  <a href="#trabajos" className="btn-outline">
                    Ver trabajos reales
                  </a>
                </div>
              </div>

              <div className="hero-moto-stage">
                <img
                  src="./hero-moto.jpg"
                  alt="Motocicleta deportiva negro mate sobre fondo oscuro en GM Motos"
                  className="hero-moto-img"
                />
              </div>
            </div>

            <aside className="hero-specs" aria-label="Especificaciones del taller">
              {currentSlide.specs.map((spec) => (
                <div className="spec-item" key={spec.label}>
                  <span className="spec-label">{spec.label}</span>
                  <span className="spec-value">{spec.value}</span>
                  <span className="spec-sub">{spec.sub}</span>
                </div>
              ))}
            </aside>
          </div>

          <div className="hero-footer-bar">
            <div className="slider-controls">
              <button
                type="button"
                className="slider-btn"
                onClick={handlePrevSlide}
                aria-label="Diapositiva anterior"
              >
                &lt;
              </button>
              <span className="slider-index">{slideIndex + 1}</span>
              <div className="slider-track" aria-hidden="true">
                <div
                  className="slider-progress"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="slider-index">{HERO_SLIDES.length}</span>
              <button
                type="button"
                className="slider-btn"
                onClick={handleNextSlide}
                aria-label="Siguiente diapositiva"
              >
                &gt;
              </button>
            </div>

            <p className="hero-slide-caption">{currentSlide.caption}</p>
          </div>
        </header>
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <main>
        {/* ¿POR QUÉ ELEGIR GM MOTOS? */}
        <section className="section-container" id="beneficios">
          <div className="section-header">
            <span className="section-kicker">Diferenciales del taller</span>
            <h2 className="section-title">¿Por qué elegir GM Motos?</h2>
          </div>

          <div className="benefits-grid">
            {BENEFITS.map((item) => (
              <article className="benefit-card" key={item.num}>
                <span className="benefit-num">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SERVICIOS */}
        <section className="section-container" id="servicios">
          <div className="section-header">
            <span className="section-kicker">Mecánica y estética</span>
            <h2 className="section-title">Servicios especializados</h2>
          </div>

          <div className="services-grid">
            {SERVICES.map((service) => (
              <article className="service-card" key={service.title}>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="wash-banner">
            <div>
              <h3>Lavado de motos &amp; Detailing</h3>
              <p>
                Limpieza profunda con productos específicos para cuidar pintura,
                transmisión y componentes eléctricos.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl('Hola GM Motos, quiero consultar por el servicio de lavado de motos.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Consultar por lavado
            </a>
          </div>
        </section>

        {/* TRABAJOS REALES Y VIDEO */}
        <section className="section-container" id="trabajos">
          <div className="section-header">
            <span className="section-kicker">Resultados comprobados</span>
            <h2 className="section-title">Trabajos reales y videos</h2>
          </div>

          <div className="works-grid">
            {REAL_WORKS.map((work) => (
              <article className="work-card" key={work.title}>
                <div className="work-media">
                  <img src={work.image} alt={work.alt} loading="lazy" />
                </div>
                <div className="work-info">
                  <h3>{work.title}</h3>
                  <p>{work.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="video-showcase">
            <div className="video-wrapper">
              <iframe
                src="https://www.youtube.com/embed/YwudpXYjIso"
                title="Video de trabajos mecánicos realizados en GM Motos"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="video-details">
              <h3>Mirá cómo trabajamos en el taller</h3>
              <p>
                Cada reparación se realiza con herramientas específicas, orden
                técnico y control final antes de entregarte la moto.
              </p>
              <a
                href={buildWhatsAppUrl('Hola GM Motos, vi sus trabajos y quiero pedir presupuesto.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Pedir presupuesto
              </a>
            </div>
          </div>
        </section>

        {/* OPINIONES DE CLIENTES */}
        <section className="section-container" id="opiniones">
          <div className="section-header">
            <span className="section-kicker">Confianza comprobada</span>
            <h2 className="section-title">Opiniones de clientes</h2>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((review) => (
              <article className="review-card" key={review.author}>
                <div>
                  <div className="review-stars" aria-label="5 de 5 estrellas">
                    ★★★★★
                  </div>
                  <p className="review-text">“{review.text}”</p>
                </div>
                <span className="review-author">{review.author}</span>
              </article>
            ))}
          </div>

          <a
            href={GOOGLE_MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Ver opiniones reales en Google
          </a>
        </section>

        {/* CONTACTO Y UBICACIÓN */}
        <section className="section-container" id="contacto">
          <div className="section-header">
            <span className="section-kicker">Dónde estamos</span>
            <h2 className="section-title">Contacto y ubicación</h2>
          </div>

          <div className="contact-layout">
            <div className="contact-card">
              <div className="contact-list">
                <div>
                  <p className="contact-item-label">Dirección</p>
                  <a
                    href={GOOGLE_MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    Av. Cobo 601, Parque Chacabuco, CABA
                  </a>
                </div>

                <div>
                  <p className="contact-item-label">Teléfono / WhatsApp</p>
                  <a href="tel:+5491133798105" className="contact-link">
                    +54 9 11 3379-8105
                  </a>
                </div>

                <div>
                  <p className="contact-item-label">Horarios de atención</p>
                  <p className="contact-link">
                    Lun a Vie: 9:30 a 19:00 hs • Sáb: 10:00 a 15:00 hs
                  </p>
                </div>
              </div>

              <div className="hero-actions">
                <a
                  href={buildWhatsAppUrl('Hola GM Motos, necesito coordinar un turno.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Escribir por WhatsApp
                </a>
                <a
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  Abrir en Google Maps
                </a>
              </div>
            </div>

            <div className="map-card">
              <iframe
                src={GOOGLE_MAPS_EMBED}
                title="Mapa de ubicación de GM Motos en Av. Cobo 601, CABA"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-brand">
          <img
            src="./logo-gm.svg"
            alt="Logo de GM Motos"
            className="footer-logo-svg"
          />
          <span>© {new Date().getFullYear()} GM Motos — Av. Cobo 601, CABA</span>
        </div>
        <span>Taller mecánico especializado en motocicletas</span>
      </footer>

      <FloatingWidgets />
    </div>
  );
}

export default App;
