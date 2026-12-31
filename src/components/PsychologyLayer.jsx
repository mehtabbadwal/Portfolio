import { useState, useRef, useEffect } from 'react';
import './PsychologyLayer.css';

export function PsychologyToggle({ isActive, onToggle }) {
  const toggleRef = useRef(null);
  const sentinelRef = useRef(null);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Only sticky when sentinel has scrolled above viewport, not when below fold
        setIsSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0, rootMargin: '-80px 0px 0px 0px' }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinelRef} className="psych-toggle-sentinel" />
      <div
        ref={toggleRef}
        className={`psych-toggle ${isSticky ? 'psych-toggle--sticky' : ''}`}
      >
        <div className="psych-toggle__inner">
          <div className="psych-toggle__text">
            <span className="psych-toggle__label">Director&rsquo;s Commentary</span>
            <span className="psych-toggle__sub">See the behavioral psychology behind each design decision</span>
          </div>
          <button
            className={`psych-toggle__switch ${isActive ? 'psych-toggle__switch--active' : ''}`}
            onClick={onToggle}
            aria-pressed={isActive}
            aria-label="Toggle psychology annotations"
          >
            <span className="psych-toggle__knob" />
          </button>
        </div>
      </div>
    </>
  );
}

export function PsychologyMarker({ principle, insight, isVisible, delay = 0 }) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (!isVisible) return null;

  return (
    <div
      className={`psych-marker ${isExpanded ? 'psych-marker--expanded' : ''}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <button
        className="psych-marker__chip"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
      >
        <span className="psych-marker__dot" />
        <span className="psych-marker__principle">{principle}</span>
        <span className={`psych-marker__chevron ${isExpanded ? 'psych-marker__chevron--up' : ''}`}>&#9662;</span>
      </button>

      {isExpanded && (
        <div className="psych-marker__card">
          <p className="psych-marker__insight">{insight}</p>
        </div>
      )}
    </div>
  );
}
