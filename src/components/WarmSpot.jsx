import { useEffect, useRef } from 'react';

function WarmSpot() {
  const spotRef = useRef(null);
  const rafRef = useRef(null);
  const mousePos = useRef({ x: -200, y: -200 });

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const spot = spotRef.current;
    if (!spot) return;

    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(() => {
          spot.style.left = `${mousePos.current.x}px`;
          spot.style.top = `${mousePos.current.y}px`;
          spot.style.opacity = '1';
          rafRef.current = null;
        });
      }
    };

    const handleMouseLeave = () => {
      spot.style.opacity = '0';
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <div
      ref={spotRef}
      style={{
        position: 'fixed',
        width: '280px',
        height: '280px',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 0,
        transform: 'translate(-50%, -50%)',
        background: 'radial-gradient(circle, rgba(196,96,62,0.06) 0%, rgba(196,96,62,0.02) 40%, transparent 70%)',
        opacity: 0,
        transition: 'opacity 0.4s ease',
        willChange: 'left, top',
      }}
    />
  );
}

export default WarmSpot;
