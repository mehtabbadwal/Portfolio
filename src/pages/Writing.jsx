import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Writing.css';

const INITIAL_ARTICLE_COUNT = 5;

const mmdArticles = [
  {
    date: 'DEC 2026',
    title: 'The trust gap between the demo and the deploy',
    description: 'Why AI products lose trust after the pilot, and how to design the landing between the demo and Day 1.',
    url: 'https://medium.com/mind-meets-design/the-trust-gap-between-the-demo-and-the-deploy-7e79d4edd920',
    image: '/mmd-trust-gap-hero.jpeg',
  },
  {
    date: 'DEC 2026',
    title: 'What a fitting room teaches about onboarding',
    description: "Nobody decides to buy the dress when they buy the dress. The decision happened five minutes earlier, in a sequence so smooth it barely registered.",
    url: 'https://medium.com/mind-meets-design/what-a-fitting-room-teaches-about-onboarding-35dd660abf79',
    image: '/mmd-fitting-room-hero.jpeg',
  },
];

const publications = [
  {
    publication: 'Bootcamp',
    date: 'DEC 2026',
    title: 'The holiday ritual your chatbot will never understand',
    description: 'What advent calendars, gift wrapping, and an eight-second pause teach us about designing with time.',
    url: 'https://medium.com/design-bootcamp/the-holiday-ritual-your-chatbot-will-never-understand-acf447b754e8',
    image: '/holiday-ritual-hero.jpeg',
  },
  {
    publication: 'UX Collective',
    date: 'DEC 2026',
    title: 'Why fashion designers sketch in fabric, not pixels',
    description: 'The medium you prototype in shapes the solutions you can imagine. Fashion\'s draping studio knows this. Product design is catching up.',
    url: 'https://medium.com/user-experience-design-1/why-fashion-designers-sketch-in-fabric-not-pixels-90d8bdb6640b',
    image: '/fashion-sketching-hero.jpeg',
  },
  {
    publication: 'Bootcamp',
    date: 'DEC 2026',
    title: 'Your AI has a personality disorder',
    description: "The most corrosive failure in AI product design isn't hallucination. It's the voice that keeps changing.",
    url: 'https://medium.com/design-bootcamp/your-ai-has-a-personality-disorder-ac22d04dfae2',
    image: '/voice-governance-hero.jpeg',
  },
];

const articles = [
  {
    year: '2026',
    date: 'NOV 4',
    readTime: 10,
    title: 'I Asked AI to Write My Portrait. It Saw a Man.',
    description: "I never told the model my gender. It defaulted to male anyway. The pronoun was the smallest problem: the same unmarked default shapes salary advice, diagnoses, and the tools we design with.",
    image: '/ai-portrait-hero.jpeg',
    slug: 'i-asked-ai-to-write-my-portrait',
  },
  {
    year: '2026',
    date: 'JUN 2',
    readTime: 7,
    title: 'The Deskilling Problem',
    description: "We measure AI adoption and report success. But if people genuinely feel more productive while actually slowing down, nobody in the system has a reliable signal for which is which.",
    image: '/deskilling_problem.svg',
    slug: 'the-deskilling-problem',
  },
  {
    year: '2026',
    date: 'MAY 19',
    readTime: 7,
    title: 'The Two-Hat Problem',
    description: "Organizational roles and working modes are not the same thing. The gap between the org chart and the actual work is where the friction lives, quietly, for years.",
    image: '/two-hat-problem.svg',
    slug: 'the-two-hat-problem',
  },
  {
    year: '2026',
    date: 'MAY 5',
    author: 'MEHTAB BADWAL',
    readTime: 7,
    title: 'The Stickiness Trap',
    description: "High retention in B2B is not the same thing as high satisfaction. It’s simply evidence that the switching cost exceeded the pain threshold — for now.",
    image: '/the-stickiness-trap.svg',
    slug: 'the-stickiness-trap',
  },
  {
    year: '2026',
    date: 'APR 16',
    readTime: 7,
    title: 'The Colleague Problem',
    description: "In enterprise software, the most common onboarding flow isn't the one you designed. It's the colleague three desks away — and that's a design signal worth reading.",
    image: '/colleague-problem.svg',
    slug: 'the-colleague-problem',
  },
  {
    year: '2026',
    date: 'MAR 15',
    readTime: 6,
    title: 'The Shadow System Problem',
    description: "Most product teams think shadow systems mean users don't understand the tool. Actually, shadow systems mean users understand it perfectly — they just understand it's not built for them.",
    image: '/shadow-system.svg',
    slug: 'shadow-system-problem',
  },
  {
    year: '2026',
    date: 'MAR 1',
    readTime: 4,
    title: 'Stay out of the way',
    description: "Design shouldn't assume how much time a person has. It should adapt to the fact that the answer changes moment to moment.",
    image: '/stay-out-of-way.svg',
    slug: 'stay-out-of-the-way',
  },
  {
    year: '2026',
    date: 'JAN 16',
    readTime: 5,
    title: 'When AI Shifts Control',
    description: 'As AI becomes embedded in everyday products, something subtle shifts in the user experience: control moves quietly from human judgment to system suggestion.',
    image: '/ai-control.svg',
    slug: 'when-ai-shifts-control',
  },
  {
    year: '2025',
    date: 'OCT 21',
    readTime: 6,
    title: 'Designing for Dignity in Healthcare',
    description: "Healthcare design isn't just about completing tasks. It's about preserving dignity when people feel most vulnerable.",
    image: '/writing-healthcare.svg',
    slug: 'designing-for-dignity',
  },
  {
    year: '2025',
    date: 'OCT 16',
    readTime: 7,
    title: "Why Users Don't Say What They Feel",
    description: 'Most user research asks people what they think about an interface. But much of what drives behavior happens before thought — in instinct, rhythm, and physical reaction.',
    image: "/writing-don't-say.svg",
    slug: 'why-users-dont-say-what-they-feel',
  },
  {
    year: '2025',
    date: 'NOV 13',
    readTime: 5,
    title: 'The Weight of Choice',
    description: "Choice doesn't exhaust us because there are too many options. It exhausts us because each decision feels heavier than it needs to.",
    image: '/writing-weight-choice.svg',
    slug: 'the-weight-of-choice',
  },
];

function Writing() {
  const pageRef = useScrollReveal();
  const [showAll, setShowAll] = useState(false);
  const visibleArticles = showAll ? articles : articles.slice(0, INITIAL_ARTICLE_COUNT);
  const hiddenCount = articles.length - INITIAL_ARTICLE_COUNT;

  return (
    <div className="writing-page" ref={pageRef}>

      {/* ── Header ── */}
      <section className="wp__header section">
        <div className="container">
          <div className="wp__section-header fade-up">
            <p className="section-label">Writing</p>
            <span className="section-rule" aria-hidden="true" />
          </div>
          <h1 className="wp__title fade-up">
            It starts with observation.{' '}
            <span className="wp__title--accent">Everything else follows.</span>
          </h1>
          <p className="wp__intro fade-up">
            I write about the behavioral layer of design. What actually happens
            when people meet the things we build for them. I publish in design
            journals and on Mind Meets Design, my essay series on Medium.
          </p>
        </div>
      </section>

      {/* ── Published In ── */}
      <section className="wp__published section">
        <div className="container">
          <div className="wp__section-header fade-up">
            <p className="section-label">Published In</p>
            <span className="section-rule" aria-hidden="true" />
          </div>
          <div className="wp__list">
            {publications.map((p, i) => (
              <a
                key={i}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`wp__row fade-up stagger-${i + 1}`}
              >
                <div className="wp__row-image">
                  <img src={p.image} alt={p.title} className="wp__row-img" />
                </div>
                <div className="wp__row-body">
                  <p className="wp__row-meta">
                    <span className="wp__row-year">{p.publication}</span>
                    <span className="wp__row-sep" aria-hidden="true">&middot;</span>
                    <span className="wp__row-date">{p.date}</span>
                  </p>
                  <h3 className="wp__row-title">{p.title}</h3>
                  <p className="wp__row-desc">{p.description}</p>
                </div>
                <span className="wp__row-cta" aria-hidden="true">Read &rarr;</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mind Meets Design ── */}
      <section className="wp__mmd section">
        <div className="container">
          <div className="wp__section-header fade-up">
            <p className="section-label">Mind Meets Design</p>
            <span className="section-rule" aria-hidden="true" />
          </div>
          <div className="wp__list">
            {mmdArticles.map((a, i) => (
              <a
                key={i}
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`wp__row fade-up stagger-${i + 1}`}
              >
                <div className="wp__row-image">
                  <img src={a.image} alt={a.title} className="wp__row-img" />
                </div>
                <div className="wp__row-body">
                  <p className="wp__row-meta">
                    <span className="wp__row-year">Mind Meets Design</span>
                    <span className="wp__row-sep" aria-hidden="true">&middot;</span>
                    <span className="wp__row-date">{a.date}</span>
                  </p>
                  <h3 className="wp__row-title">{a.title}</h3>
                  <p className="wp__row-desc">{a.description}</p>
                </div>
                <span className="wp__row-cta" aria-hidden="true">Read &rarr;</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Earlier Writing ── */}
      <section className="wp__articles section">
        <div className="container">
          <div className="wp__section-header fade-up">
            <p className="section-label">Earlier Writing</p>
            <span className="section-rule" aria-hidden="true" />
          </div>
          <div className="wp__list">
            {visibleArticles.map((a, i) => (
              <Link
                key={i}
                to={`/blog/${a.slug}`}
                className={`wp__row fade-up stagger-${Math.min(i + 1, 6)}`}
              >
                <div className="wp__row-image">
                  <img src={a.image} alt={a.title} className="wp__row-img" />
                </div>
                <div className="wp__row-body">
                  <p className="wp__row-meta">
                    <span className="wp__row-year">{a.year}</span>
                    <span className="wp__row-sep" aria-hidden="true">&middot;</span>
                    <span className="wp__row-date">{a.date}</span>
                    <span className="wp__row-sep" aria-hidden="true">&middot;</span>
                    <span className="wp__row-read">{a.readTime} min read</span>
                  </p>
                  <h3 className="wp__row-title">{a.title}</h3>
                  <p className="wp__row-desc">{a.description}</p>
                </div>
                <span className="wp__row-cta" aria-hidden="true">Read &rarr;</span>
              </Link>
            ))}
            {!showAll && hiddenCount > 0 && (
              <button
                className="wp__show-more fade-up"
                onClick={() => setShowAll(true)}
              >
                Show {hiddenCount} more
              </button>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}

export default Writing;
