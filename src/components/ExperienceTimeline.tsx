'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Briefcase,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { experiences, type Experience } from '@/data/portfolio';

interface RoleTheme {
  gradientBar: string;
  nodeBg: string;
  nodeRing: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  cardHoverBorder: string;
  chipBg: string;
  chipText: string;
  chipBorder: string;
  accentText: string;
  dotColor: string;
}

const ROLE_THEMES: Record<string, RoleTheme> = {
  'ukg-fulltime': {
    gradientBar: 'from-emerald-500 via-teal-400 to-cyan-500',
    nodeBg: 'bg-gradient-to-br from-emerald-500 to-teal-400',
    nodeRing: 'ring-emerald-400/35 shadow-[0_0_24px_rgba(16,185,129,0.55)]',
    badgeBg: 'bg-emerald-500/12',
    badgeText: 'text-emerald-700',
    badgeBorder: 'border-emerald-500/30',
    cardHoverBorder: 'hover:border-emerald-400/70 hover:shadow-[0_20px_50px_-18px_rgba(16,185,129,0.3)]',
    chipBg: 'bg-emerald-50',
    chipText: 'text-emerald-800',
    chipBorder: 'border-emerald-200/80',
    accentText: 'text-emerald-700',
    dotColor: 'bg-emerald-500',
  },
  'ukg-intern': {
    gradientBar: 'from-cyan-500 via-sky-500 to-blue-500',
    nodeBg: 'bg-gradient-to-br from-cyan-500 to-blue-500',
    nodeRing: 'ring-cyan-400/35 shadow-[0_0_22px_rgba(6,182,212,0.5)]',
    badgeBg: 'bg-sky-500/12',
    badgeText: 'text-sky-700',
    badgeBorder: 'border-sky-500/30',
    cardHoverBorder: 'hover:border-sky-400/70 hover:shadow-[0_20px_50px_-18px_rgba(14,165,233,0.28)]',
    chipBg: 'bg-sky-50',
    chipText: 'text-sky-800',
    chipBorder: 'border-sky-200/80',
    accentText: 'text-sky-700',
    dotColor: 'bg-sky-500',
  },
  'ongc-intern': {
    gradientBar: 'from-amber-500 via-orange-500 to-rose-500',
    nodeBg: 'bg-gradient-to-br from-amber-500 to-orange-500',
    nodeRing: 'ring-amber-400/35 shadow-[0_0_22px_rgba(245,158,11,0.5)]',
    badgeBg: 'bg-amber-500/12',
    badgeText: 'text-amber-800',
    badgeBorder: 'border-amber-500/30',
    cardHoverBorder: 'hover:border-amber-400/70 hover:shadow-[0_20px_50px_-18px_rgba(245,158,11,0.28)]',
    chipBg: 'bg-amber-50',
    chipText: 'text-amber-900',
    chipBorder: 'border-amber-200/80',
    accentText: 'text-amber-700',
    dotColor: 'bg-amber-500',
  },
  'infosys-intern': {
    gradientBar: 'from-indigo-500 via-violet-500 to-purple-500',
    nodeBg: 'bg-gradient-to-br from-indigo-500 to-violet-500',
    nodeRing: 'ring-indigo-400/35 shadow-[0_0_22px_rgba(99,102,241,0.5)]',
    badgeBg: 'bg-indigo-500/12',
    badgeText: 'text-indigo-700',
    badgeBorder: 'border-indigo-500/30',
    cardHoverBorder: 'hover:border-indigo-400/70 hover:shadow-[0_20px_50px_-18px_rgba(99,102,241,0.28)]',
    chipBg: 'bg-indigo-50',
    chipText: 'text-indigo-800',
    chipBorder: 'border-indigo-200/80',
    accentText: 'text-indigo-700',
    dotColor: 'bg-indigo-500',
  },
  'cisco-intern': {
    gradientBar: 'from-rose-500 via-pink-500 to-fuchsia-500',
    nodeBg: 'bg-gradient-to-br from-rose-500 to-fuchsia-500',
    nodeRing: 'ring-rose-400/35 shadow-[0_0_22px_rgba(244,63,94,0.48)]',
    badgeBg: 'bg-rose-500/12',
    badgeText: 'text-rose-700',
    badgeBorder: 'border-rose-500/30',
    cardHoverBorder: 'hover:border-rose-400/70 hover:shadow-[0_20px_50px_-18px_rgba(244,63,94,0.28)]',
    chipBg: 'bg-rose-50',
    chipText: 'text-rose-800',
    chipBorder: 'border-rose-200/80',
    accentText: 'text-rose-700',
    dotColor: 'bg-rose-500',
  },
};

const DEFAULT_THEME = ROLE_THEMES['ukg-intern'];

const IMPACT_STATS = [
  {
    value: '05',
    label: 'Roles Completed',
    sub: 'Full-time + 4 internships',
    gradient: 'from-indigo-600 to-blue-500',
    tint: 'bg-indigo-50/90 border-indigo-200/70',
  },
  {
    value: '04',
    label: 'Organizations',
    sub: 'UKG · ONGC · Infosys · Cisco',
    gradient: 'from-cyan-600 to-emerald-500',
    tint: 'bg-cyan-50/90 border-cyan-200/70',
  },
  {
    value: '2024–26',
    label: 'Growth Arc',
    sub: 'Intern → Solution Consultant',
    gradient: 'from-amber-500 to-orange-500',
    tint: 'bg-amber-50/90 border-amber-200/70',
  },
  {
    value: 'WFM',
    label: 'Core Practice',
    sub: 'Enterprise SaaS Consulting',
    gradient: 'from-violet-600 to-fuchsia-500',
    tint: 'bg-violet-50/90 border-violet-200/70',
  },
];

function formatLocationBadge(exp: Experience): string {
  if (exp.type === 'Virtual Internship' && exp.location.toLowerCase() === 'virtual') {
    return 'Virtual Internship';
  }
  return `${exp.type} · ${exp.location}`;
}

export function ExperienceTimeline({
  onSelect,
}: {
  onSelect: (exp: Experience) => void;
}) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string>(experiences[0].id);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.78', 'end 0.6'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div id="experience-impact">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow-dark inline-flex items-center gap-2">
            <TrendingUp size={13} className="text-indigo-600" />
            03 / Career Trajectory
          </span>
          <h2 className="text-[clamp(2.25rem,5.2vw,4.15rem)] font-semibold tracking-[-0.042em] leading-[1.03] text-slate-950 mt-3">
            Experience <em className="serif-accent-dark">&amp; Impact</em>
          </h2>
          <p className="text-[15.5px] text-slate-600 mt-3 max-w-xl leading-relaxed">
            An accelerating arc from network simulation and applied ML into enterprise
            Workforce Management consulting at UKG. Click any milestone to expand impact.
          </p>
        </motion.div>

        <Link
          href="/experience"
          className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-gradient-to-r hover:from-indigo-600 hover:to-cyan-600 transition-all shadow-md hover:shadow-lg shrink-0 self-start md:self-auto"
        >
          <span>Full timeline</span>
          <ArrowRight size={15} />
        </Link>
      </div>

      {/* Animated Impact Stats Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 mb-14">
        {IMPACT_STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -5, transition: { duration: 0.22 } }}
            className={`rounded-2xl border p-5 sm:p-6 ${stat.tint} backdrop-blur-sm relative overflow-hidden group`}
          >
            <div
              className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${stat.gradient} opacity-80 group-hover:opacity-100 transition-opacity`}
            />
            <p
              className={`text-2xl sm:text-3xl font-bold tracking-[-0.04em] bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent tabular-nums`}
            >
              {stat.value}
            </p>
            <p className="text-sm font-semibold text-slate-900 mt-1.5">{stat.label}</p>
            <p className="text-xs text-slate-600 mt-0.5">{stat.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Scroll-Driven Gradient Timeline */}
      <div ref={timelineRef} className="relative pl-8 sm:pl-12 md:pl-16">
        {/* Static track */}
        <div
          aria-hidden="true"
          className="absolute left-[11px] sm:left-[19px] md:left-[23px] top-3 bottom-3 w-[3px] rounded-full bg-slate-200/90"
        />

        {/* Animated gradient progress rail */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleY: lineScaleY,
            transformOrigin: 'top',
            background:
              'linear-gradient(to bottom, #10b981 0%, #06b6d4 28%, #f59e0b 54%, #6366f1 78%, #f43f5e 100%)',
          }}
          className="absolute left-[11px] sm:left-[19px] md:left-[23px] top-3 bottom-3 w-[3px] rounded-full"
        />

        <div className="space-y-6">
          {experiences.map((exp, idx) => {
            const theme = ROLE_THEMES[exp.id] ?? DEFAULT_THEME;
            const isExpanded = expandedId === exp.id;

            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -20, y: 18 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.58,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Glowing Timeline Node */}
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    type: 'spring',
                    stiffness: 320,
                    damping: 18,
                    delay: idx * 0.07,
                  }}
                  aria-hidden="true"
                  className={`absolute -left-[29px] sm:-left-[37px] md:-left-[41px] top-7 w-[18px] h-[18px] rounded-full ${theme.nodeBg} ring-4 ${theme.nodeRing} flex items-center justify-center`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </motion.span>

                {/* Role Card */}
                <div
                  onClick={() => setExpandedId(isExpanded ? '' : exp.id)}
                  className={`group relative overflow-hidden rounded-[26px] border border-slate-200/90 bg-white/95 backdrop-blur-sm p-6 sm:p-7 transition-all duration-300 cursor-pointer ${theme.cardHoverBorder} ${
                    isExpanded ? 'shadow-[0_18px_46px_-18px_rgba(15,23,42,0.18)]' : 'shadow-[0_6px_22px_-12px_rgba(15,23,42,0.1)]'
                  }`}
                >
                  {/* Top colored accent bar */}
                  <div
                    className={`absolute inset-x-0 top-0 h-[3.5px] bg-gradient-to-r ${theme.gradientBar} ${
                      isExpanded ? 'opacity-100' : 'opacity-65 group-hover:opacity-100'
                    } transition-opacity`}
                  />

                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${theme.badgeBg} ${theme.badgeText} ${theme.badgeBorder}`}
                        >
                          <Briefcase size={11} />
                          {exp.company}
                        </span>

                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-emerald-700 border border-emerald-400/50 bg-emerald-50">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Current Role
                          </span>
                        )}

                        <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                          <MapPin size={11} />
                          {formatLocationBadge(exp)}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.028em] text-slate-950 leading-snug">
                        {exp.position}
                      </h3>

                      <p className="text-[14.5px] sm:text-[15px] text-slate-600 mt-2 max-w-2xl leading-relaxed">
                        {exp.description}
                      </p>
                    </div>

                    {/* Period + Expand controls */}
                    <div className="flex lg:flex-col items-center lg:items-end justify-between gap-3 shrink-0">
                      <span className="font-mono text-[11.5px] font-medium text-slate-600 bg-slate-100 border border-slate-200/80 px-3 py-1.5 rounded-full whitespace-nowrap tabular-nums">
                        {exp.period}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelect(exp);
                          }}
                          aria-label={`Open full details for ${exp.company}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium text-slate-700 border border-slate-200 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors"
                        >
                          <span>Details</span>
                          <ArrowUpRight size={13} />
                        </button>
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                          className={`w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center ${theme.accentText} bg-slate-50`}
                        >
                          <ChevronDown size={15} />
                        </motion.span>
                      </div>
                    </div>
                  </div>

                  {/* Animated Accordion Content */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 mt-5 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-6">
                          <div className="lg:col-span-8">
                            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 mb-3 inline-flex items-center gap-1.5">
                              <Sparkles size={11} className={theme.accentText} />
                              Key Impact &amp; Responsibilities
                            </p>
                            <ul className="space-y-2.5">
                              {exp.responsibilities.map((item, rIdx) => (
                                <motion.li
                                  key={item}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.32, delay: rIdx * 0.06 }}
                                  className="flex items-start gap-2.5 text-[14px] text-slate-700 leading-relaxed"
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${theme.dotColor}`}
                                  />
                                  <span>{item}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>

                          <div className="lg:col-span-4">
                            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 mb-3">
                              Focus Areas &amp; Tools
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {exp.technologies.map((tech, tIdx) => (
                                <motion.span
                                  key={tech}
                                  initial={{ opacity: 0, scale: 0.88 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ duration: 0.25, delay: tIdx * 0.04 }}
                                  className={`px-2.5 py-1 rounded-full text-[11.5px] font-medium border ${theme.chipBg} ${theme.chipText} ${theme.chipBorder}`}
                                >
                                  {tech}
                                </motion.span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
