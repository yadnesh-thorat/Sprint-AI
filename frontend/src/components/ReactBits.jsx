import React, { useRef, useState } from 'react';

/**
 * React Bits-inspired SpotlightPill
 * Floating pill container with subtle cursor-tracked ambient spotlight.
 */
export function SpotlightPill({
  children,
  className = '',
  spotlightColor = 'rgba(0, 82, 204, 0.12)',
}) {
  const pillRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!pillRef.current) return;
    const rect = pillRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={pillRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(240px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 70%)`,
        }}
      />
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}

/**
 * React Bits-inspired Magnet
 * Subtle spring-like magnetic cursor pull for primary actions.
 */
export function Magnet({
  children,
  className = '',
  strength = 0.22,
  disabled = false,
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (disabled || !ref.current) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex ${className}`}
    >
      <div
        className="inline-flex transition-transform duration-200 ease-out will-change-transform"
        style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * React Bits-inspired ShinyText
 * Crisp specular light sweep over text labels (respects reduced motion).
 */
export function ShinyText({ children, className = '' }) {
  return <span className={`rb-shiny-text ${className}`}>{children}</span>;
}
