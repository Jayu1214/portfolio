'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

const STATEMENT =
  'I believe enterprise technology works best when strategy meets engineering — aligning Workforce Management with clarity, building responsible AI guardrails, and solving complex problems with precision.';

const HIGHLIGHT_WORDS = new Set([
  'strategy',
  'engineering',
  'Workforce',
  'Management',
  'AI',
  'guardrails,',
  'precision.',
]);

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  const isAccent = HIGHLIGHT_WORDS.has(word);
  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.26em] transition-none ${
        isAccent ? 'gradient-text font-semibold' : ''
      }`}
    >
      {word}
    </motion.span>
  );
}

export function ScrollManifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  const words = STATEMENT.split(' ');

  const summaryItems = [
    { label: 'Current Role', value: 'Solution Consultant, UKG', accent: 'border-emerald-400/50 text-emerald-300' },
    { label: 'Practice', value: 'Workforce Management', accent: 'border-cyan-400/50 text-cyan-300' },
    { label: 'Education', value: 'B.Tech CS · 7.2 / 10', accent: 'border-indigo-400/50 text-indigo-300' },
    { label: 'Internships', value: 'UKG · ONGC · Infosys · Cisco', accent: 'border-amber-400/50 text-amber-300' },
  ];

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-28 sm:py-36 lg:py-44 bg-[#060711] relative border-b border-indigo-400/15 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[320px] rounded-full bg-indigo-600/15 blur-[130px]"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex items-center justify-between mb-12">
          <span className="eyebrow">01 / Philosophy</span>
          <span className="font-mono text-[11px] text-sky-300/60 hidden sm:inline">
            PUNE · 18.5204° N, 73.8567° E
          </span>
        </div>

        <p className="text-[clamp(1.65rem,4vw,3.15rem)] font-medium leading-[1.22] tracking-[-0.03em] text-slate-50">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = Math.min(start + 1.6 / words.length, 1);
            return (
              <Word key={`${word}-${i}`} word={word} progress={scrollYProgress} range={[start, end]} />
            );
          })}
        </p>

        <div className="mt-16 pt-10 border-t border-white/[0.1] grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {summaryItems.map((item) => (
            <div key={item.label} className={`pl-3.5 border-l-2 ${item.accent.split(' ')[0]}`}>
              <p className={`font-mono text-[10.5px] uppercase tracking-[0.16em] mb-1.5 ${item.accent.split(' ')[1]}`}>
                {item.label}
              </p>
              <p className="text-[15px] text-white font-medium">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
