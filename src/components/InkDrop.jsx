import { useEffect, useRef } from 'react';
import './InkDrop.css';

function InkDrop() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const container = containerRef.current;
    if (!container) return;

    const handleClick = (e) => {
      const drop = document.createElement('div');
      drop.className = 'ink-drop-ripple';
      drop.style.left = `${e.clientX}px`;
      drop.style.top = `${e.clientY}px`;
      container.appendChild(drop);

      drop.addEventListener('animationend', () => {
        drop.remove();
      });
    };

    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, []);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return <div ref={containerRef} className="ink-drop-container" />;
}

export default InkDrop;
