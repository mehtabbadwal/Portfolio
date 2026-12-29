import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Contact.css';

function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const openChatbot = () => {
    window.dispatchEvent(new CustomEvent('open-chatbot'));
  };

  return (
    <section className="contact">
      <div className="container">
        <div className="contact__grid">

          {/* Left column — the message */}
          <div className="contact__left">
            <div className="contact__rule" aria-hidden="true" />

            <h1 className="contact__opening">
              Glad you&rsquo;re here.<br />
              <span>Let&rsquo;s talk.</span>
            </h1>

            <p className="contact__paragraph">
              I design conversational AI. The part where someone talks to a system
              and it either earns trust or loses it in three seconds.
            </p>

            <p className="contact__paragraph">
              Before that, I spent years in enterprise product design, learning how
              large systems break down when no one&rsquo;s looking at the behavioral layer.
              That&rsquo;s still where I work best: the gap between what a product does
              and what a person actually experiences.
            </p>

            <p className="contact__paragraph">
              If you&rsquo;re building something where the interaction is the product,
              I&rsquo;d like to hear about it.
            </p>
          </div>

          {/* Right column — contact options */}
          <div className="contact__right">

            {/* Availability */}
            <div className="contact__availability">
              <div className="contact__avail-row">
                <span className="contact__green-dot" aria-hidden="true" />
                <span className="contact__avail-text">Open to UX and conversational AI roles</span>
              </div>
              <span className="contact__avail-note">San Diego &middot; open to remote</span>
            </div>

            {/* Primary email card */}
            <a href="mailto:mehtabbadwal@gmail.com" className="contact__primary">
              <span className="contact__primary-label">Email, the best way</span>
              <span className="contact__primary-email">mehtabbadwal@gmail.com</span>
              <span className="contact__primary-cta">
                Send a note <span className="contact__primary-arrow" aria-hidden="true">&rarr;</span>
              </span>
            </a>

            {/* Secondary links */}
            <div className="contact__secondary">
              <a
                href="https://linkedin.com/in/mehtabbadwal"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__secondary-link"
              >
                <span className="contact__secondary-link-label">
                  LinkedIn
                  <span className="contact__secondary-link-meta">/ for the formal route</span>
                </span>
                <span className="contact__secondary-arrow" aria-hidden="true">&rarr;</span>
              </a>

              <a
                href={`${import.meta.env.BASE_URL}resume-mehtab-badwal.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__secondary-link"
              >
                <span className="contact__secondary-link-label">
                  Resume
                  <span className="contact__secondary-link-meta">/ if you need the paper trail</span>
                </span>
                <span className="contact__secondary-arrow" aria-hidden="true">&rarr;</span>
              </a>

              <Link to="/writing" className="contact__secondary-link">
                <span className="contact__secondary-link-label">
                  Published Writing
                  <span className="contact__secondary-link-meta">/ if you&rsquo;d rather read first</span>
                </span>
                <span className="contact__secondary-arrow" aria-hidden="true">&rarr;</span>
              </Link>

              <button
                type="button"
                onClick={openChatbot}
                className="contact__secondary-link contact__secondary-link--chatbot"
              >
                <span className="contact__secondary-link-label">
                  <span className="contact__chatbot-sparkle" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 0 C10 0 11.5 7.5 13 9 C14.5 10.5 20 10 20 10 C20 10 14.5 11.5 13 13 C11.5 14.5 10 20 10 20 C10 20 8.5 14.5 7 13 C5.5 11.5 0 10 0 10 C0 10 5.5 8.5 7 9 C8.5 9.5 10 0 10 0Z" fill="currentColor" />
                    </svg>
                  </span>
                  Ask AI Mehtab
                  <span className="contact__secondary-link-meta">/ the lowest-friction option</span>
                </span>
                <span className="contact__secondary-arrow" aria-hidden="true">&rarr;</span>
              </button>
            </div>

            {/* Response time note */}
            <p className="contact__response">
              <span className="contact__response-icon" aria-hidden="true" />
              Usually reply within 48 hours.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
