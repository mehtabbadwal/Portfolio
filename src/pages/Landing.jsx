import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { AnimatedDivider } from './AnimatedDivider';
import { MetricCounter } from '../components/MetricCounter';
import SideStepper from '../components/SideStepper';
import './Landing.css';

const projectCards = [
  {
    title: 'HPE Chatbot',
    year: '2025',
    category: 'Enterprise Systems \u00B7 Conversational AI',
    description: 'The fix wasn\u2019t smarter AI. It was more honest AI.',
    metrics: [
      { value: '32%', label: 'fewer escalations' },
      { value: '3x', label: 'chatbot usage' },
      { value: '2 min', label: 'avg resolution time' },
    ],
    slug: 'hpe-chatbot',
    image: 'hpe-chatbot-hero.svg',
  },
  {
    title: 'HPE PFA',
    year: '2025',
    category: 'Enterprise Systems',
    description: 'For power users, a cleaner interface is actually slower. So I built a denser one.',
    metrics: [
      { value: '75%', label: 'fewer clicks' },
      { value: '3 wks', label: 'MVP shipped' },
    ],
    slug: 'hpe-pfa',
    image: 'pfa-hero.svg',
  },
  {
    title: 'Qubera',
    year: '2024',
    category: 'AI Product',
    description: 'Analysts knew what questions to ask. The tool just made them ask manually, every time.',
    metrics: [
      { value: '85%', label: 'faster extraction' },
      { value: '30%', label: 'faster decisions' },
    ],
    slug: 'qubera',
    image: 'qubera-hero.webp',
  },
  {
    title: 'Fluidra',
    year: '2023',
    category: 'Mobile \u00B7 Field Service',
    description: 'Built around the 40-minute window, not the system.',
    metrics: [
      { value: '40%', label: 'feature adoption' },
      { value: '25%', label: 'task efficiency' },
    ],
    slug: 'fluidra',
    image: 'fluidra-service-hero.webp',
  },
];

const testimonials = [
  {
    quote: 'We have spoken about philosophy, psychology, neuro-economics that shape our everyday lives. All of these elements show up subtly in her work. She notices the friction points that others overlook and finds ways to make interactions feel more natural.',
    author: 'Navya Nayaki Yelloji',
    role: 'Sr. Product Manager \u00B7 HPE',
    relationship: 'Worked together on the same team',
  },
  {
    quote: 'Mehtab is a kind, empathetic person and a fierce advocate for the user.',
    author: 'Jennifer Cline',
    role: 'UX Manager \u00B7 Senior UX Architect \u00B7 Fluidra',
    relationship: 'Managed Mehtab directly',
  },
];

const articles = [
  {
    title: 'The Holiday Ritual Your Chatbot Will Never Understand',
    excerpt: 'What advent calendars, gift wrapping, and an eight-second pause teach us about designing with time.',
    date: 'DEC 2026',
    readTime: '7 min read',
    publication: 'Bootcamp',
    url: 'https://medium.com/design-bootcamp/the-holiday-ritual-your-chatbot-will-never-understand-acf447b754e8',
  },
  {
    title: 'Why Fashion Designers Sketch in Fabric, Not Pixels',
    excerpt: 'The medium you prototype in shapes the solutions you can imagine. Fashion\u2019s draping studio knows this. Product design is catching up.',
    date: 'DEC 2026',
    readTime: '7 min read',
    publication: 'UX Collective',
    url: 'https://medium.com/user-experience-design-1/why-fashion-designers-sketch-in-fabric-not-pixels-90d8bdb6640b',
  },
  {
    title: 'Your AI Has a Personality Disorder',
    excerpt: 'The most corrosive failure in AI product design isn\u2019t hallucination. It\u2019s the voice that keeps changing.',
    date: 'DEC 2026',
    readTime: '8 min read',
    publication: 'Bootcamp',
    url: 'https://medium.com/design-bootcamp/your-ai-has-a-personality-disorder-ac22d04dfae2',
  },
];

function Landing() {
  const pageRef = useScrollReveal();

  return (
    <div className="landing" ref={pageRef}>
      <SideStepper />
      {/* ── Hero ── */}
      <section id="approach" className="hero section">
        <div className="container hero__grid">
          <div className="hero__content">
            <div className="hero__accent-line fade-up stagger-1" />
            <h1 className="hero__statement fade-up stagger-1">
              <span className="hero__statement-line">People tell machines things</span>
              <span className="hero__statement-line hero__statement-line--accent">they won&rsquo;t say out loud to another person.</span>
            </h1>
            <p className="hero__subhead fade-up stagger-2">
              I design conversational AI that respects that. The timing, the tone, the recovery when the system gets it wrong. Behavioral design applied where it matters most.
            </p>
            <p className="hero__bio fade-up stagger-3">
              I&rsquo;m <em>Mehtab</em>. Came to UX through fashion. Now I design the conversations people have with AI.
            </p>
            <div className="hero__actions fade-up stagger-4">
              <Link to="/work" className="btn btn--filled">See the work &rarr;</Link>
              <Link to="/contact" className="btn">Let&rsquo;s talk</Link>
            </div>
            <Link to="/writing" className="hero__learn-more fade-up stagger-5">
              Or see what I write when no one assigns it &rarr;
            </Link>
          </div>
          <div className="hero__photo fade-up stagger-3">
            <img
              src="/hero-photo.jpeg"
              alt="Mehtab Badwal"
              className="hero__photo-img"
            />
          </div>
        </div>
      </section>

      {/* ── Selected Work ── */}
      <section id="selected-work" className="work section">
        <div className="container">
          <div className="work__header fade-up">
            <p className="section-label">Selected Work</p>
            <span className="section-rule" aria-hidden="true" />
            <Link to="/work" className="work__view-all">View all work &rarr;</Link>
          </div>

          {/* Vertical Stack */}
          <div className="work-list">
            {projectCards.map((project, i) => (
              <Link
                to={`/case-studies/${project.slug}`}
                key={project.slug}
                className={`work-card fade-up stagger-${i + 1}`}
              >
                <span className="work-card__number">0{i + 1}</span>
                <div className="work-card__body">
                  <p className="project-card__desc">{project.description}</p>
                  <h3 className="project-card__title">{project.title}</h3>
                  <div className="project-card__meta">
                    <span className="project-card__year">{project.year}</span>
                    <span className="project-card__dot" />
                    <span className="project-card__cat">{project.category}</span>
                  </div>
                  <div className="project-card__metrics">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="metric metric--small">
                        <MetricCounter value={m.value} className="metric__value" />
                        <span className="metric__label">{m.label}</span>
                      </div>
                    ))}
                  </div>
                  <span className="project-card__cta">Read case study &rarr;</span>
                </div>
                <div className="work-card__image">
                  {project.image ? (
                    <img
                      src={`${import.meta.env.BASE_URL}${project.image}`}
                      alt={`${project.title} interface`}
                      className="work-card__img"
                    />
                  ) : (
                    <div className="project-card__placeholder">
                      <span>{project.title}</span>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Practice ── */}
      <section id="practice" className="practice section">
        <div className="container">
          <div className="practice__header fade-up">
            <p className="section-label">Practice</p>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <div className="practice__grid">
            <div className="practice__col fade-up stagger-1">
              <p className="practice__col-title">Frameworks I think with</p>
              <ul className="practice__list">
                <li>Fogg Behavior Model</li>
                <li>Hick&rsquo;s Law</li>
                <li>Norman</li>
                <li>Mental Models</li>
                <li>Kahneman</li>
              </ul>
            </div>

            <div className="practice__col fade-up stagger-2">
              <p className="practice__col-title">Tools I build with</p>
              <ul className="practice__list">
                <li>My beautiful brain</li>
                <li>Figma</li>
                <li>Claude Code</li>
                <li>Lovable</li>
              </ul>
            </div>

            <div className="practice__col fade-up stagger-3">
              <p className="practice__col-title">Domains I work in</p>
              <ul className="practice__list">
                <li>Conversational AI</li>
                <li>Agentic Products</li>
                <li>Enterprise B2B</li>
                <li>Fintech</li>
                <li>Field Service</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <AnimatedDivider />

      {/* ── Testimonials ── */}
      <section id="people" className="testimonials section">
        <div className="container">
          <div className="testimonials__header fade-up">
            <p className="section-label">From the people I&rsquo;ve built with</p>
            <span className="section-rule section-rule--dark" aria-hidden="true" />
            <div className="testimonials__accent" />
          </div>
          <div className="testimonials__grid">
            {testimonials.map((t, i) => (
              <blockquote key={i} className={`testimonial fade-up stagger-${i + 1}`}>
                <span className="testimonial__mark">&ldquo;</span>
                <p className="testimonial__quote">{t.quote}</p>
                <footer className="testimonial__author">
                  <strong>{t.author}</strong>
                  <span>{t.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
          <div className="testimonials__footer fade-up">
            <p>Across enterprise, startup, and field environments.</p>
            <div className="testimonials__tags">
              <span className="testimonials__tag">HPE</span>
              <span className="testimonials__tag">Fluidra</span>
              <span className="testimonials__tag">Qubera</span>
            </div>
          </div>
        </div>
      </section>

      <AnimatedDivider />

      {/* ── Writing ── */}
      <section id="writing" className="writing section">
        <div className="container">
          <div className="writing__header fade-up">
            <p className="section-label">Published Writing</p>
            <span className="section-rule section-rule--terracotta" aria-hidden="true" />
          </div>

          <div className="writing__list">
            {articles.map((article, i) => {
              const inner = (
                <>
                  <span className="writing-item__number">0{i + 1}</span>
                  <div className="writing-item__body">
                    <h3 className="writing-item__title">{article.title}</h3>
                    <p className="writing-item__excerpt">{article.excerpt}</p>
                  </div>
                  <div className="writing-item__meta">
                    {article.publication && (
                      <span className="writing-item__publication">{article.publication}</span>
                    )}
                    <span className="writing-item__date">{article.date}</span>
                    <span className="writing-item__read-time">{article.readTime}</span>
                    <span className="writing-item__arrow" aria-hidden="true">&rarr;</span>
                  </div>
                </>
              );

              return article.url ? (
                <a
                  href={article.url}
                  key={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`writing-item fade-up stagger-${i + 1}`}
                >
                  {inner}
                </a>
              ) : (
                <Link
                  to={`/blog/${article.slug}`}
                  key={article.slug}
                  className={`writing-item fade-up stagger-${i + 1}`}
                >
                  {inner}
                </Link>
              );
            })}
          </div>

          <div className="writing__footer fade-up">
            <p className="writing__footer-text">16 pieces published. More on the way.</p>
            <Link to="/writing" className="writing__view-all">All pieces &rarr;</Link>
          </div>
        </div>
      </section>

      <AnimatedDivider />

      {/* ── CTA ── */}
      <section id="connect" className="cta section">
        <div className="container">
          <div className="cta__header fade-up">
            <p className="section-label">Work with Mehtab</p>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <div className="cta__grid">
            <div className="cta__content">
              <h2 className="cta__heading fade-up">
                Designing conversations that actually work.
              </h2>
              <p className="cta__sub fade-up">
                I bring behavioral psychology to conversational AI. The systems I design read the room, recover from failure, and earn trust over time.
              </p>
              <div className="cta__actions fade-up">
                <Link to="/contact" className="btn btn--accent cta__email">
                  Let&rsquo;s talk &rarr;
                </Link>
                <a href={`${import.meta.env.BASE_URL}resume-mehtab-badwal.pdf`} target="_blank" rel="noopener noreferrer" className="btn cta__resume">
                  View resume
                </a>
              </div>
              <p className="cta__no-hard-feelings fade-up">
                If not, no hard feelings. Someone else will.
              </p>
              <p className="cta__chatbot-line fade-up">
                Not ready to write an email?{' '}
                <button
                  type="button"
                  className="cta__chatbot-link"
                  onClick={() => window.dispatchEvent(new CustomEvent('open-chatbot'))}
                >
                  Talk to AI me &rarr;
                </button>
                <br />
                <span className="cta__chatbot-sub">
                  It knows my work, speaks in my voice, and won&rsquo;t pretend to know what it doesn&rsquo;t.
                </span>
              </p>
            </div>

            <div className="cta__side fade-up">
              <div className="cta__status">
                <div className="cta__badge">
                  <span className="green-dot green-dot--lg" />
                  <span>Open to senior &amp; staff conversational AI roles</span>
                </div>
                <p className="cta__location">San Diego &middot; open to remote</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;
