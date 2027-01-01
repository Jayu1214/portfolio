'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ROW_TOP = [
  { tag: 'DOMAIN', label: 'Workforce Management', dot: 'bg-emerald-400', border: 'hover:border-emerald-400/50', tagText: 'text-emerald-300' },
  { tag: 'ENTERPRISE', label: 'SaaS Architecture', dot: 'bg-cyan-400', border: 'hover:border-cyan-400/50', tagText: 'text-cyan-300' },
  { tag: 'AI SAFETY', label: 'LLM Guardrails', dot: 'bg-violet-400', border: 'hover:border-violet-400/50', tagText: 'text-violet-300' },
  { tag: 'DATA', label: 'ML Forecasting', dot: 'bg-amber-400', border: 'hover:border-amber-400/50', tagText: 'text-amber-300' },
  { tag: 'SECURITY', label: 'Packet Analysis', dot: 'bg-rose-400', border: 'hover:border-rose-400/50', tagText: 'text-rose-300' },
  { tag: 'AUTOMATION', label: 'Cross-Platform CLI', dot: 'bg-indigo-400', border: 'hover:border-indigo-400/50', tagText: 'text-indigo-300' },
];

const ROW_BOTTOM = [
  { tag: 'CURRENT', label: 'UKG · Solution Consultant', dot: 'bg-emerald-400', border: 'hover:border-emerald-400/50', tagText: 'text-emerald-300' },
  { tag: 'PRIOR', label: 'ONGC · Data Science', dot: 'bg-amber-400', border: 'hover:border-amber-400/50', tagText: 'text-amber-300' },
  { tag: 'PRIOR', label: 'Infosys Springboard · ML', dot: 'bg-indigo-400', border: 'hover:border-indigo-400/50', tagText: 'text-indigo-300' },
  { tag: 'PRIOR', label: 'Cisco · NetSec Analyst', dot: 'bg-rose-400', border: 'hover:border-rose-400/50', tagText: 'text-rose-300' },
  { tag: 'CERT', label: 'Google Cybersecurity', dot: 'bg-cyan-400', border: 'hover:border-cyan-400/50', tagText: 'text-cyan-300' },
  { tag: 'DEGREE', label: 'B.Tech CS · SIT Pune', dot: 'bg-violet-400', border: 'hover:border-violet-400/50', tagText: 'text-violet-300' },
];

function Tile({
  tag,
  label,
  dot,
  border,
  tagText,
}: {
  tag: string;
  label: string;
  dot: string;
  border: string;
  tagText: string;
}) {
  return (
    <div
      className={`shrink-0 w-[260px] sm:w-[340px] h-[112px] sm:h-[132px] rounded-2xl border border-white/[0.11] bg-gradient-to-br from-[#0e1226] to-[#080a16] px-6 py-5 flex flex-col justify-between transition-colors ${border}`}
    >
      <span className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] ${tagText}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
        {tag}
      </span>
      <span className="text-lg sm:text-2xl font-medium tracking-[-0.03em] text-slate-50">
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
      className="py-16 sm:py-24 bg-[#060711] border-y border-indigo-400/15 overflow-x-clip select-none relative"
    >
      <div className="space-y-4">
        <motion.div
          style={{ x: xTop }}
          className="flex gap-4 w-max will-change-transform"
        >
          {[...ROW_TOP, ...ROW_TOP, ...ROW_TOP].map((item, i) => (
            <Tile key={`top-${i}`} {...item} />
          ))}
        </motion.div>

        <motion.div
          style={{ x: xBottom }}
          className="flex gap-4 w-max will-change-transform"
        >
          {[...ROW_BOTTOM, ...ROW_BOTTOM, ...ROW_BOTTOM].map((item, i) => (
            <Tile key={`bot-${i}`} {...item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
