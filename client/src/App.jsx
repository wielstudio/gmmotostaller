import { useState } from 'react';
import './App.css';
import {
  BENEFITS,
  HERO_SLIDES,
  REAL_WORKS,
  REVIEWS,
  SERVICES,
  buildWhatsAppUrl,
} from './data/siteData';

const GOOGLE_MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=Av.+Cobo+601,+Buenos+Aires';
const GOOGLE_MAPS_EMBED =
  'https://maps.google.com/maps?q=Av.%20Cobo%20601,%20Buenos%20Aires&t=&z=16&ie=UTF8&iwloc=&output=embed';

function App() {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = HERO_SLIDES[slideIndex];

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
            <a href="#inicio" className="brand-logo">
              <span className="brand-mark" aria-hidden="true">
                GM
              </span>
              <span>GM MOTOS</span>
            </a>

            <ul className="nav-links">
              <li>
                <a href="#beneficios">TALLER</a>
              </li>
              <li>
                <a href="#servicios">SERVICIOS</a>
              </li>
              <li>
                <a href="#trabajos">TRABAJOS</a>
              </li>
              <li>
                <a href="#contacto">UBICACIÓN</a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl('Hola GM Motos, quiero reservar un turno para mi moto.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-cta"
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
                  src="/hero-moto.jpg"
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
                  <p className="contact-item-label">Horarios</p>
                  <p className="contact-link">Lunes a Sábados — Atención con turno</p>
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
        <span>© {new Date().getFullYear()} GM Motos — Av. Cobo 601, CABA</span>
        <span>Taller mecánico especializado en motocicletas</span>
      </footer>

      {/* BOTÓN FLOTANTE DE WHATSAPP ACCESIBLE */}
      <a
        href={buildWhatsAppUrl('Hola GM Motos, quiero hacer una consulta.')}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Contactar a GM Motos por WhatsApp"
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.17 1.6 5.98L0 24l6.22-1.63a11.9 11.9 0 0 0 5.84 1.49h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.43Zm-8.46 18.37h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.69.97.99-3.6-.24-.37a9.89 9.89 0 0 1-1.52-5.31c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.91 7.01c0 5.47-4.46 9.9-9.97 9.9Zm5.44-7.43c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </a>
    </div>
  );
}

export default App;
