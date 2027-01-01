'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

const STATEMENT =
  'I believe enterprise technology works best when strategy meets engineering — aligning Workforce Management with clarity, building responsible AI guardrails, and solving complex problems with precision.';

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.24, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em] transition-none">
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

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-28 sm:py-36 lg:py-44 bg-black relative border-b border-white/[0.08]"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex items-center justify-between mb-12">
          <span className="eyebrow">01 / Philosophy</span>
          <span className="font-mono text-[11px] text-white/35 hidden sm:inline">
            PUNE · 18.5204° N, 73.8567° E
          </span>
        </div>

        <p className="text-[clamp(1.65rem,4vw,3.15rem)] font-medium leading-[1.22] tracking-[-0.03em] text-white">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = Math.min(start + 1.6 / words.length, 1);
            return (
              <Word key={`${word}-${i}`} word={word} progress={scrollYProgress} range={[start, end]} />
            );
          })}
        </p>

        <div className="mt-16 pt-10 border-t border-white/[0.09] grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40 mb-1.5">
              Current Role
            </p>
            <p className="text-[15px] text-white font-medium">Solution Consultant, UKG</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40 mb-1.5">
              Practice
            </p>
            <p className="text-[15px] text-white font-medium">Workforce Management</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40 mb-1.5">
              Education
            </p>
            <p className="text-[15px] text-white font-medium">B.Tech CS · 7.2 / 10</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40 mb-1.5">
              Internships
            </p>
            <p className="text-[15px] text-white font-medium">UKG · ONGC · Infosys · Cisco</p>
          </div>
        </div>
      </div>
    </section>
  );
}
