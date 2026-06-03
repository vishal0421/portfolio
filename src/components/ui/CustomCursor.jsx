import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) return;

    const moveDot = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX - 4}px`;
        dotRef.current.style.top = `${e.clientY - 4}px`;
      }
    };

    const animateRing = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.12;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = `${ring.current.x - 18}px`;
        ringRef.current.style.top = `${ring.current.y - 18}px`;
      }
      rafRef.current = requestAnimationFrame(animateRing);
    };

    const handleClick = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = 'scale(3)';
        setTimeout(() => {
          if (dotRef.current) dotRef.current.style.transform = 'scale(1)';
        }, 200);
      }
    };

    const handleHover = (e) => {
      const isLink = e.target.closest('a, button, [data-hover]');
      if (ringRef.current) {
        ringRef.current.style.width = isLink ? '54px' : '36px';
        ringRef.current.style.height = isLink ? '54px' : '36px';
        ringRef.current.style.borderColor = isLink ? 'rgba(0,229,255,0.8)' : 'rgba(0,229,255,0.5)';
        if (isLink) {
          ringRef.current.style.left = `${ring.current.x - 27}px`;
          ringRef.current.style.top = `${ring.current.y - 27}px`;
        }
      }
    };

    window.addEventListener('mousemove', moveDot);
    window.addEventListener('mousemove', handleHover);
    window.addEventListener('click', handleClick);
    animateRing();

    return () => {
      window.removeEventListener('mousemove', moveDot);
      window.removeEventListener('mousemove', handleHover);
      window.removeEventListener('click', handleClick);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
