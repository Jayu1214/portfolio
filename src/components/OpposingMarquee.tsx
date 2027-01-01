'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Palette strictly from claude-skill 3d-jack-portfolio-hero.md:
// #0C0C0C, #D7E2EA, #646973, #BBCCD7, #18011F, #B600A8, #7621B0, #BE4C00
const ROW_TOP = [
  { tag: 'DOMAIN', label: 'Workforce Management', accent: '#B600A8' },
  { tag: 'ENTERPRISE', label: 'SaaS Architecture', accent: '#7621B0' },
  { tag: 'AI SAFETY', label: 'LLM Guardrails', accent: '#BE4C00' },
  { tag: 'DATA', label: 'ML Forecasting', accent: '#B600A8' },
  { tag: 'SECURITY', label: 'Packet Analysis', accent: '#7621B0' },
  { tag: 'AUTOMATION', label: 'Cross-Platform CLI', accent: '#BE4C00' },
];

const ROW_BOTTOM = [
  { tag: 'CURRENT', label: 'UKG · Solution Consultant', accent: '#BE4C00' },
  { tag: 'PRIOR', label: 'ONGC · Data Science', accent: '#B600A8' },
  { tag: 'PRIOR', label: 'Infosys Springboard · ML', accent: '#7621B0' },
  { tag: 'PRIOR', label: 'Cisco · NetSec Analyst', accent: '#BE4C00' },
  { tag: 'CERT', label: 'Google Cybersecurity', accent: '#B600A8' },
  { tag: 'DEGREE', label: 'B.Tech CS · SIT Pune', accent: '#7621B0' },
];

function Tile({ tag, label, accent }: { tag: string; label: string; accent: string }) {
  return (
    <div className="shrink-0 w-[260px] sm:w-[340px] h-[112px] sm:h-[132px] rounded-2xl border border-[#D7E2EA]/20 bg-[#121212] px-6 py-5 flex flex-col justify-between transition-colors hover:border-[#D7E2EA]/50 relative overflow-hidden">
      <div
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{ background: `linear-gradient(90deg, #18011F, ${accent})` }}
      />
      <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#BBCCD7]">
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
        {tag}
      </span>
      <span className="text-lg sm:text-2xl font-semibold uppercase tracking-[-0.02em] text-[#D7E2EA]">
        {label}
      </span>
    </div>
  );
}

export function OpposingMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const xTop = useTransform(scrollYProgress, [0, 1], ['-18%', '4%']);
  const xBottom = useTransform(scrollYProgress, [0, 1], ['4%', '-18%']);

  return (
    <section
      ref={ref}
      aria-label="Capabilities and milestones"
      className="py-16 sm:py-24 bg-[#0C0C0C] border-y border-[#D7E2EA]/12 overflow-x-clip select-none"
    >
      <div className="space-y-4">
        <motion.div style={{ x: xTop }} className="flex gap-4 w-max will-change-transform">
          {[...ROW_TOP, ...ROW_TOP, ...ROW_TOP].map((item, i) => (
            <Tile key={`top-${i}`} {...item} />
          ))}
        </motion.div>

        <motion.div style={{ x: xBottom }} className="flex gap-4 w-max will-change-transform">
          {[...ROW_BOTTOM, ...ROW_BOTTOM, ...ROW_BOTTOM].map((item, i) => (
            <Tile key={`bot-${i}`} {...item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
