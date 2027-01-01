'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Preloader() {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisible(false);
      return;
    }

    // Play once per session so sub-page navigation feels instant
    if (typeof window !== 'undefined' && sessionStorage.getItem('jt_intro_done') === '1') {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 780;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          sessionStorage.setItem('jt_intro_done', '1');
        }, 160);
      }
    };

    raf = requestAnimationFrame(tick);
    // Hard fail-safe so the curtain can never block content
    const safety = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem('jt_intro_done', '1');
    }, 1600);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(safety);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] bg-[#050505] text-white flex flex-col justify-between p-6 sm:p-10 pointer-events-auto"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
            <span>Jay Trivedi</span>
            <span>Portfolio · 2027</span>
          </div>

          <div className="flex items-end justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/40 hidden sm:inline">
              Loading experience
            </span>
            <span className="text-[clamp(4.5rem,18vw,14rem)] font-light leading-[0.82] tracking-[-0.06em] tabular-nums text-white">
              {String(count).padStart(2, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
