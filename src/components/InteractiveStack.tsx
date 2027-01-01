'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Code2,
  ShieldCheck,
  Sparkles,
  Layers,
  Cpu,
} from 'lucide-react';
import { skillGroups } from '@/data/portfolio';

interface StackTheme {
  icon: React.ReactNode;
  gradient: string;
  spotlight: string;
  borderHover: string;
  badgeBg: string;
  badgeText: string;
  pillBg: string;
  pillBorder: string;
  pillText: string;
  pillHover: string;
  shortLabel: string;
  subtitle: string;
}

const STACK_THEMES: Record<string, StackTheme> = {
  consulting: {
    icon: <Briefcase size={18} className="text-white" />,
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
    spotlight: 'rgba(16, 185, 129, 0.14)',
    borderHover: 'hover:border-emerald-400/70',
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-700',
    pillBg: 'bg-emerald-50/70',
    pillBorder: 'border-emerald-200/90',
    pillText: 'text-emerald-950',
    pillHover: 'hover:bg-emerald-600 hover:text-white hover:border-emerald-600',
    shortLabel: 'Consulting & WFM',
    subtitle: 'Aligning enterprise requirements with SaaS capabilities',
  },
  programming: {
    icon: <Code2 size={18} className="text-white" />,
    gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
    spotlight: 'rgba(6, 182, 212, 0.15)',
    borderHover: 'hover:border-sky-400/70',
    badgeBg: 'bg-sky-50',
    badgeText: 'text-sky-700',
    pillBg: 'bg-sky-50/75',
    pillBorder: 'border-sky-200/90',
    pillText: 'text-sky-950',
    pillHover: 'hover:bg-blue-600 hover:text-white hover:border-blue-600',
    shortLabel: 'Code & Data',
    subtitle: 'Engineering, automation, forecasting & ML foundations',
  },
  tools: {
    icon: <ShieldCheck size={18} className="text-white" />,
    gradient: 'from-violet-500 via-purple-500 to-fuchsia-500',
    spotlight: 'rgba(139, 92, 246, 0.15)',
    borderHover: 'hover:border-violet-400/70',
    badgeBg: 'bg-violet-50',
    badgeText: 'text-violet-700',
    pillBg: 'bg-violet-50/75',
    pillBorder: 'border-violet-200/90',
    pillText: 'text-violet-950',
    pillHover: 'hover:bg-violet-600 hover:text-white hover:border-violet-600',
    shortLabel: 'Tools & Security',
    subtitle: 'Full-stack frameworks, BI analytics & infosec toolkits',
  },
  professional: {
    icon: <Sparkles size={18} className="text-white" />,
    gradient: 'from-amber-500 via-orange-500 to-rose-500',
    spotlight: 'rgba(245, 158, 11, 0.15)',
    borderHover: 'hover:border-amber-400/70',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-800',
    pillBg: 'bg-amber-50/75',
    pillBorder: 'border-amber-200/90',
    pillText: 'text-amber-950',
    pillHover: 'hover:bg-orange-500 hover:text-white hover:border-orange-500',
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
      transition={{
        duration: 0.48,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`group relative overflow-hidden rounded-[28px] border border-slate-200/90 bg-white/95 p-6 sm:p-7 transition-all duration-300 shadow-[0_8px_28px_-14px_rgba(15,23,42,0.12)] ${theme.borderHover} ${
        isSingle ? 'md:col-span-2' : ''
      }`}
    >
      {/* Pointer-following radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}% ${coords.y}%, ${theme.spotlight}, transparent 68%)`,
        }}
      />

      {/* Top gradient bar */}
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${theme.gradient}`} />

      <div className="relative z-10 flex flex-col h-full">
        {/* Card header */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3.5">
            <motion.div
              whileHover={{ rotate: 8, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 320, damping: 16 }}
              className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${theme.gradient} flex items-center justify-center shadow-md shrink-0`}
            >
              {theme.icon}
            </motion.div>
            <div>
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-slate-950 leading-snug">
                {group.title}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">{theme.subtitle}</p>
            </div>
          </div>

          <span
            className={`font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full ${theme.badgeBg} ${theme.badgeText} shrink-0 tabular-nums`}
          >
            {group.items.length}
          </span>
        </div>

        {/* Animated Skill Pills */}
        <div className="flex flex-wrap gap-2 mt-auto pt-2">
          {group.items.map((item, i) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, y: 10, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.34,
                delay: i * 0.035,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -3,
                scale: 1.04,
                transition: { type: 'spring', stiffness: 400, damping: 20 },
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-medium border cursor-default transition-colors duration-200 ${theme.pillBg} ${theme.pillBorder} ${theme.pillText} ${theme.pillHover}`}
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
    { id: 'all', label: 'All Domains', gradient: 'from-slate-900 via-indigo-900 to-cyan-900' },
    ...skillGroups.map((g) => ({
      id: g.id,
      label: STACK_THEMES[g.id]?.shortLabel ?? g.title,
      gradient: STACK_THEMES[g.id]?.gradient ?? 'from-indigo-500 to-cyan-500',
    })),
  ];

  const visibleGroups =
    activeTab === 'all'
      ? skillGroups
      : skillGroups.filter((g) => g.id === activeTab);

  return (
    <div id="stack" className="mt-28 sm:mt-36">
      {/* Header + Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow-dark inline-flex items-center gap-2">
            <Layers size={13} className="text-violet-600" />
            04 / Capabilities
          </span>
          <h2 className="text-[clamp(2.15rem,4.8vw,3.75rem)] font-semibold tracking-[-0.042em] leading-[1.04] text-slate-950 mt-3">
            Technical &amp; Consulting <em className="serif-accent-dark">Stack</em>
          </h2>
          <p className="text-[15px] text-slate-600 mt-2.5 max-w-xl">
            Filter by discipline or hover across cards to explore the tools spanning
            enterprise WFM consulting, software engineering, and cybersecurity.
          </p>
        </motion.div>

        {/* Animated Shared-Element Tab Bar */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-white/90 border border-slate-200/90 shadow-sm self-start lg:self-auto">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActive ? 'text-white' : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="stack-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className={`absolute inset-0 rounded-full bg-gradient-to-r ${tab.gradient} shadow-sm`}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento Spotlight Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
      >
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

      {/* Dual-Direction Continuous Marquee Ribbon */}
      <div className="mt-10 rounded-[26px] border border-indigo-200/50 bg-gradient-to-r from-[#0b1026] via-[#0e1535] to-[#0a1a2b] py-5 overflow-hidden marquee-pause relative shadow-[0_18px_45px_-20px_rgba(15,23,42,0.4)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0b1026] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0a1a2b] to-transparent z-10"
        />

        <div className="flex w-max animate-marquee-left gap-3 mb-3">
          {[...TICKER_ROW_1, ...TICKER_ROW_1].map((item, i) => (
            <span
              key={`r1-${i}`}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 text-cyan-100 text-xs font-mono tracking-wide whitespace-nowrap"
            >
              <Cpu size={11} className="text-emerald-400" />
              {item}
            </span>
          ))}
        </div>

        <div className="flex w-max animate-marquee-right gap-3">
          {[...TICKER_ROW_2, ...TICKER_ROW_2].map((item, i) => (
            <span
              key={`r2-${i}`}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 text-indigo-100 text-xs font-mono tracking-wide whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
