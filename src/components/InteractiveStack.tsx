'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Code2, ShieldCheck, Sparkles, Layers, Cpu } from 'lucide-react';
import { skillGroups } from '@/data/portfolio';

// Accent tokens strictly from claude-skill/examples/3d-jack-portfolio-hero.md:
// #18011F, #B600A8, #7621B0, #BE4C00, #0C0C0C, #D7E2EA, #646973, #BBCCD7
const STACK_THEMES: Record<
  string,
  {
    icon: React.ReactNode;
    gradient: string;
    primary: string;
    spotlight: string;
    shortLabel: string;
    subtitle: string;
  }
> = {
  consulting: {
    icon: <Briefcase size={18} className="text-white" />,
    gradient: 'linear-gradient(123deg, #18011F 0%, #B600A8 100%)',
    primary: '#B600A8',
    spotlight: 'rgba(182, 0, 168, 0.12)',
    shortLabel: 'Consulting & WFM',
    subtitle: 'Aligning enterprise requirements with SaaS capabilities',
  },
  programming: {
    icon: <Code2 size={18} className="text-white" />,
    gradient: 'linear-gradient(123deg, #B600A8 0%, #7621B0 100%)',
    primary: '#7621B0',
    spotlight: 'rgba(118, 33, 176, 0.13)',
    shortLabel: 'Code & Data',
    subtitle: 'Engineering, automation, forecasting & ML foundations',
  },
  tools: {
    icon: <ShieldCheck size={18} className="text-white" />,
    gradient: 'linear-gradient(123deg, #7621B0 0%, #BE4C00 100%)',
    primary: '#BE4C00',
    spotlight: 'rgba(190, 76, 0, 0.12)',
    shortLabel: 'Tools & Security',
    subtitle: 'Full-stack frameworks, BI analytics & infosec toolkits',
  },
  professional: {
    icon: <Sparkles size={18} className="text-white" />,
    gradient: 'linear-gradient(123deg, #18011F 7%, #B600A8 50%, #BE4C00 100%)',
    primary: '#7621B0',
    spotlight: 'rgba(118, 33, 176, 0.12)',
    shortLabel: 'Core Strengths',
    subtitle: 'Discovery, clarity & cross-functional execution',
  },
};

const TICKER_ROW_1 = [
  'Workforce Management',
  'Enterprise SaaS',
  'Python',
  'Machine Learning',
  'Wireshark',
  'Power BI',
  'Requirements Discovery',
  'Flask',
];

const TICKER_ROW_2 = [
  'Streamlit',
  'MongoDB',
  'MySQL',
  'Burp Suite',
  'Kali Linux',
  'Cisco Packet Tracer',
  'SQL',
  'Java',
  'Bash',
];

function SpotlightCard({
  group,
  index,
  isSingle,
}: {
  group: (typeof skillGroups)[number];
  index: number;
  isSingle: boolean;
}) {
  const theme = STACK_THEMES[group.id] ?? STACK_THEMES.consulting;
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.48, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`group relative overflow-hidden rounded-[28px] border border-[#0C0C0C]/15 bg-[#FFFFFF] p-6 sm:p-7 transition-all duration-300 shadow-[0_8px_28px_-14px_rgba(12,12,12,0.14)] hover:border-[#7621B0]/60 ${
        isSingle ? 'md:col-span-2' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}% ${coords.y}%, ${theme.spotlight}, transparent 68%)`,
        }}
      />

      <div className="absolute inset-x-0 top-0 h-1.5" style={{ background: theme.gradient }} />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3.5">
            <motion.div
              whileHover={{ rotate: 8, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 320, damping: 16 }}
              className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-md shrink-0"
              style={{ background: theme.gradient }}
            >
              {theme.icon}
            </motion.div>
            <div>
              <h3 className="text-lg font-bold uppercase tracking-tight text-[#0C0C0C] leading-snug">
                {group.title}
              </h3>
              <p className="text-xs text-[#646973] mt-0.5">{theme.subtitle}</p>
            </div>
          </div>

          <span
            className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 tabular-nums text-white"
            style={{ background: theme.gradient }}
          >
            {group.items.length}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto pt-2">
          {group.items.map((item, i) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, y: 10, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.34, delay: i * 0.035, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{
                y: -3,
                scale: 1.04,
                backgroundColor: theme.primary,
                color: '#FFFFFF',
                borderColor: theme.primary,
                transition: { type: 'spring', stiffness: 400, damping: 20 },
              }}
              className="inline-flex items-center px-3.5 py-2 rounded-full text-[13px] font-medium border border-[#0C0C0C]/15 bg-[#D7E2EA]/25 text-[#0C0C0C] cursor-default transition-colors"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function InteractiveStack() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const tabs = [
    { id: 'all', label: 'All Domains', gradient: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)' },
    ...skillGroups.map((g) => ({
      id: g.id,
      label: STACK_THEMES[g.id]?.shortLabel ?? g.title,
      gradient: STACK_THEMES[g.id]?.gradient ?? 'linear-gradient(123deg, #B600A8, #7621B0)',
    })),
  ];

  const visibleGroups =
    activeTab === 'all' ? skillGroups : skillGroups.filter((g) => g.id === activeTab);

  return (
    <div id="stack" className="mt-28 sm:mt-36">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow-dark inline-flex items-center gap-2">
            <Layers size={13} style={{ color: '#7621B0' }} />
            04 / Capabilities
          </span>
          <h2 className="text-[clamp(2.35rem,6vw,4.6rem)] font-black uppercase tracking-tight leading-[0.96] text-[#0C0C0C] mt-3">
            Technical &amp; Consulting <span className="jack-gradient-text">Stack</span>
          </h2>
          <p className="text-[15px] text-[#0C0C0C]/65 mt-2.5 max-w-xl">
            Filter by discipline or hover across cards to explore the tools spanning
            enterprise WFM consulting, software engineering, and cybersecurity.
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-[#D7E2EA]/35 border border-[#0C0C0C]/15 self-start lg:self-auto">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium uppercase tracking-wider transition-colors whitespace-nowrap ${
                  isActive ? 'text-white' : 'text-[#0C0C0C]/70 hover:text-[#0C0C0C]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="stack-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full shadow-sm"
                    style={{ background: tab.gradient }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        <AnimatePresence mode="popLayout">
          {visibleGroups.map((group, idx) => (
            <SpotlightCard
              key={group.id}
              group={group}
              index={idx}
              isSingle={visibleGroups.length === 1}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Dual-Direction Continuous Marquee Ribbon using exact claude-skill #0C0C0C + ContactButton gradient accents */}
      <div className="mt-10 rounded-[28px] border-2 border-[#0C0C0C] bg-[#0C0C0C] py-5 overflow-hidden marquee-pause relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0C0C0C] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0C0C0C] to-transparent z-10"
        />

        <div className="flex w-max animate-marquee-left gap-3 mb-3">
          {[...TICKER_ROW_1, ...TICKER_ROW_1].map((item, i) => (
            <span
              key={`r1-${i}`}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#B600A8]/50 bg-[#18011F] text-[#D7E2EA] text-xs font-mono uppercase tracking-wider whitespace-nowrap"
            >
              <Cpu size={11} style={{ color: '#B600A8' }} />
              {item}
            </span>
          ))}
        </div>

        <div className="flex w-max animate-marquee-right gap-3">
          {[...TICKER_ROW_2, ...TICKER_ROW_2].map((item, i) => (
            <span
              key={`r2-${i}`}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#BE4C00]/50 bg-[#121212] text-[#D7E2EA] text-xs font-mono uppercase tracking-wider whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#BE4C00' }} />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
