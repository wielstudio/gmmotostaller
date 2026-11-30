import { useEffect, useRef, useState } from 'react';
import {
  CHAT_QUICK_OPTIONS,
  buildWhatsAppUrl,
  getAutoReply,
} from '../data/siteData';

export function FloatingWidgets() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: '¡Hola! Soy el asistente automático de GM Motos. Consultame por horarios, ubicación, servicios o turnos.',
    },
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 320);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (chatOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, chatOpen]);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: trimmed,
    };

    const botMsg = {
      id: Date.now() + 1,
      sender: 'bot',
      text: getAutoReply(trimmed),
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInputValue('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  return (
    <>
      {chatOpen && (
        <section
          className="chat-widget-panel"
          aria-label="Chat de consultas automáticas de GM Motos"
        >
          <header className="chat-widget-header">
            <div className="chat-widget-title-group">
              <img
                src="./logo-gm.svg"
                alt=""
                className="chat-widget-logo"
                aria-hidden="true"
              />
              <div>
                <strong>Asistente GM Motos</strong>
                <span>Respuestas automáticas</span>
              </div>
            </div>
            <button
              type="button"
              className="chat-close-btn"
              onClick={() => setChatOpen(false)}
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </header>

          <div className="chat-messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-bubble ${msg.sender === 'user' ? 'is-user' : 'is-bot'}`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-quick-replies">
            {CHAT_QUICK_OPTIONS.map((option) => (
              <button
                key={option.label}
                type="button"
                className="chat-chip"
                onClick={() => sendMessage(option.query)}
              >
                {option.label}
              </button>
            ))}
          </div>

          <form className="chat-input-form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Escribí tu consulta..."
              aria-label="Escribí tu consulta"
            />
            <button type="submit" aria-label="Enviar consulta">
              Enviar
            </button>
          </form>

          <a
            href={buildWhatsAppUrl('Hola GM Motos, vengo desde el chat de la web y quiero consultar.')}
            target="_blank"
            rel="noopener noreferrer"
            className="chat-wa-handoff"
          >
            Hablar directo por WhatsApp →
          </a>
        </section>
      )}

      <div className="floating-stack">
        {showScrollTop && (
          <button
            type="button"
            className="floating-btn scroll-top-btn"
            onClick={handleScrollTop}
            aria-label="Volver arriba"
            title="Volver arriba"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 15l-6-6-6 6" />
            </svg>
          </button>
        )}

        <button
          type="button"
          className={`floating-btn chat-toggle-btn ${chatOpen ? 'is-active' : ''}`}
          onClick={() => setChatOpen((prev) => !prev)}
          aria-expanded={chatOpen}
          aria-label={chatOpen ? 'Cerrar asistente automático' : 'Abrir chat de consultas automáticas'}
          title="Consultas automáticas"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </button>

        <a
          href={buildWhatsAppUrl('Hola GM Motos, quiero hacer una consulta.')}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-btn whatsapp-float"
          aria-label="Contactar a GM Motos por WhatsApp"
          title="WhatsApp"
        >
          <svg
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.17 1.6 5.98L0 24l6.22-1.63a11.9 11.9 0 0 0 5.84 1.49h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.43Zm-8.46 18.37h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.69.97.99-3.6-.24-.37a9.89 9.89 0 0 1-1.52-5.31c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.91 7.01c0 5.47-4.46 9.9-9.97 9.9Zm5.44-7.43c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
          </svg>
        </a>
      </div>
    </>
  );
}
