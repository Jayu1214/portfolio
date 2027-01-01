'use client';

import React, { useRef } from 'react';

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  padding?: number;
}

export function Magnetic({
  children,
  className = '',
  strength = 3.2,
}: MagneticProps) {
  const innerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }
    const el = innerRef.current;
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.transition = 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = `translate3d(${dx / strength}px, ${dy / strength}px, 0)`;
  };

  const handleLeave = () => {
    const el = innerRef.current;
    if (!el) return;
    el.style.transition = 'transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)';
    el.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
