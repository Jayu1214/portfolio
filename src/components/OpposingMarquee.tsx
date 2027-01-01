'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ROW_TOP = [
  { tag: 'DOMAIN', label: 'Workforce Management' },
  { tag: 'ENTERPRISE', label: 'SaaS Architecture' },
  { tag: 'AI SAFETY', label: 'LLM Guardrails' },
  { tag: 'DATA', label: 'ML Forecasting' },
  { tag: 'SECURITY', label: 'Packet Analysis' },
  { tag: 'AUTOMATION', label: 'Cross-Platform CLI' },
];

const ROW_BOTTOM = [
  { tag: 'CURRENT', label: 'UKG · Solution Consultant' },
  { tag: 'PRIOR', label: 'ONGC · Data Science' },
  { tag: 'PRIOR', label: 'Infosys Springboard · ML' },
  { tag: 'PRIOR', label: 'Cisco · NetSec Analyst' },
  { tag: 'CERT', label: 'Google Cybersecurity' },
  { tag: 'DEGREE', label: 'B.Tech CS · SIT Pune' },
];

function Tile({ tag, label }: { tag: string; label: string }) {
  return (
    <div className="shrink-0 w-[260px] sm:w-[340px] h-[112px] sm:h-[132px] rounded-2xl border border-white/[0.11] bg-[#090909] px-6 py-5 flex flex-col justify-between hover:border-white/30 transition-colors">
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/38">
        {tag}
      </span>
      <span className="text-lg sm:text-2xl font-medium tracking-[-0.03em] text-white/90">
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
      className="py-16 sm:py-24 bg-black border-y border-white/[0.08] overflow-x-clip select-none"
    >
      <div className="space-y-4">
        <motion.div
          style={{ x: xTop }}
          className="flex gap-4 w-max will-change-transform"
        >
          {[...ROW_TOP, ...ROW_TOP, ...ROW_TOP].map((item, i) => (
            <Tile key={`top-${i}`} tag={item.tag} label={item.label} />
          ))}
        </motion.div>

        <motion.div
          style={{ x: xBottom }}
          className="flex gap-4 w-max will-change-transform"
        >
          {[...ROW_BOTTOM, ...ROW_BOTTOM, ...ROW_BOTTOM].map((item, i) => (
            <Tile key={`bot-${i}`} tag={item.tag} label={item.label} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
