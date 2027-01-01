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

// Accent tokens strictly from claude-skill/examples/3d-jack-portfolio-hero.md
const ROLE_ACCENTS: Record<string, { primary: string; secondary: string; softBg: string }> = {
  'ukg-fulltime': { primary: '#B600A8', secondary: '#7621B0', softBg: 'rgba(182, 0, 168, 0.08)' },
  'ukg-intern': { primary: '#7621B0', secondary: '#B600A8', softBg: 'rgba(118, 33, 176, 0.08)' },
  'ongc-intern': { primary: '#BE4C00', secondary: '#B600A8', softBg: 'rgba(190, 76, 0, 0.08)' },
  'infosys-intern': { primary: '#B600A8', secondary: '#BE4C00', softBg: 'rgba(182, 0, 168, 0.07)' },
  'cisco-intern': { primary: '#7621B0', secondary: '#BE4C00', softBg: 'rgba(118, 33, 176, 0.07)' },
};

const IMPACT_STATS = [
  { value: '05', label: 'Roles Completed', sub: 'Full-time + 4 internships', grad: 'linear-gradient(123deg, #18011F 0%, #B600A8 100%)' },
  { value: '04', label: 'Organizations', sub: 'UKG · ONGC · Infosys · Cisco', grad: 'linear-gradient(123deg, #B600A8 0%, #7621B0 100%)' },
  { value: '2024–26', label: 'Growth Arc', sub: 'Intern → Solution Consultant', grad: 'linear-gradient(123deg, #7621B0 0%, #BE4C00 100%)' },
  { value: 'WFM', label: 'Core Practice', sub: 'Enterprise SaaS Consulting', grad: 'linear-gradient(123deg, #18011F 7%, #B600A8 50%, #BE4C00 100%)' },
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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow-dark inline-flex items-center gap-2">
            <TrendingUp size={13} style={{ color: '#B600A8' }} />
            03 / Career Trajectory
          </span>
          <h2 className="text-[clamp(2.5rem,7vw,5.4rem)] font-black uppercase tracking-tight leading-[0.95] text-[#0C0C0C] mt-3">
            Experience <span className="jack-gradient-text">&amp; Impact</span>
          </h2>
          <p className="text-[15.5px] text-[#0C0C0C]/65 mt-3 max-w-xl leading-relaxed">
            An accelerating arc from network simulation and applied ML into enterprise
            Workforce Management consulting at UKG. Click any milestone to expand impact.
          </p>
        </motion.div>

        <Link
          href="/experience"
          className="jack-contact-btn px-7 py-3 text-xs sm:text-sm shrink-0 self-start md:self-auto"
        >
          <span>Full Timeline</span>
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
            transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -5, transition: { duration: 0.22 } }}
            className="rounded-3xl border border-[#0C0C0C]/15 bg-[#FFFFFF] p-5 sm:p-6 relative overflow-hidden shadow-[0_8px_24px_-14px_rgba(12,12,12,0.16)]"
          >
            <div
              className="absolute inset-x-0 top-0 h-1.5"
              style={{ background: stat.grad }}
            />
            <p
              className="text-3xl sm:text-4xl font-black tracking-tight tabular-nums bg-clip-text text-transparent"
              style={{ backgroundImage: stat.grad }}
            >
              {stat.value}
            </p>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#0C0C0C] mt-1.5">
              {stat.label}
            </p>
            <p className="text-xs text-[#0C0C0C]/60 mt-0.5">{stat.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Scroll-Driven Gradient Timeline */}
      <div ref={timelineRef} className="relative pl-8 sm:pl-12 md:pl-16">
        <div
          aria-hidden="true"
          className="absolute left-[11px] sm:left-[19px] md:left-[23px] top-3 bottom-3 w-[3px] rounded-full bg-[#0C0C0C]/15"
        />

        <motion.div
          aria-hidden="true"
          style={{
            scaleY: lineScaleY,
            transformOrigin: 'top',
            background:
              'linear-gradient(180deg, #18011F 0%, #B600A8 35%, #7621B0 70%, #BE4C00 100%)',
          }}
          className="absolute left-[11px] sm:left-[19px] md:left-[23px] top-3 bottom-3 w-[3px] rounded-full"
        />

        <div className="space-y-6">
          {experiences.map((exp, idx) => {
            const accent = ROLE_ACCENTS[exp.id] ?? ROLE_ACCENTS['ukg-fulltime'];
            const isExpanded = expandedId === exp.id;

            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -20, y: 18 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.58, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18, delay: idx * 0.07 }}
                  aria-hidden="true"
                  className="absolute -left-[29px] sm:-left-[37px] md:-left-[41px] top-7 w-[18px] h-[18px] rounded-full ring-4 ring-white flex items-center justify-center"
                  style={{
                    background: `linear-gradient(123deg, ${accent.primary}, ${accent.secondary})`,
                    boxShadow: `0 0 18px ${accent.primary}66`,
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </motion.span>

                <div
                  onClick={() => setExpandedId(isExpanded ? '' : exp.id)}
                  className={`group relative overflow-hidden rounded-[28px] border border-[#0C0C0C]/15 bg-[#FFFFFF] p-6 sm:p-7 transition-all duration-300 cursor-pointer hover:border-[#7621B0]/55 ${
                    isExpanded
                      ? 'shadow-[0_18px_46px_-18px_rgba(118,33,176,0.22)]'
                      : 'shadow-[0_6px_22px_-12px_rgba(12,12,12,0.12)]'
                  }`}
                >
                  <div
                    className="absolute inset-x-0 top-0 h-[3.5px] transition-opacity"
                    style={{
                      background: `linear-gradient(123deg, #18011F 0%, ${accent.primary} 50%, ${accent.secondary} 100%)`,
                      opacity: isExpanded ? 1 : 0.7,
                    }}
                  />

                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2.5">
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider"
                          style={{
                            backgroundColor: accent.softBg,
                            color: accent.primary,
                            border: `1px solid ${accent.primary}33`,
                          }}
                        >
                          <Briefcase size={11} />
                          {exp.company}
                        </span>

                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-white jack-gradient-bg">
                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                            Current
                          </span>
                        )}

                        <span className="inline-flex items-center gap-1 text-xs text-[#646973]">
                          <MapPin size={11} />
                          {formatLocationBadge(exp)}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-[-0.015em] text-[#0C0C0C] leading-snug">
                        {exp.position}
                      </h3>

                      <p className="text-[14.5px] sm:text-[15px] text-[#0C0C0C]/65 mt-2 max-w-2xl leading-relaxed">
                        {exp.description}
                      </p>
                    </div>

                    <div className="flex lg:flex-col items-center lg:items-end justify-between gap-3 shrink-0">
                      <span className="font-mono text-[11.5px] font-medium text-[#0C0C0C]/80 bg-[#D7E2EA]/40 border border-[#0C0C0C]/12 px-3 py-1.5 rounded-full whitespace-nowrap tabular-nums">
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
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider text-[#0C0C0C] border border-[#0C0C0C]/25 hover:bg-[#0C0C0C] hover:text-white transition-colors"
                        >
                          <span>Details</span>
                          <ArrowUpRight size={13} />
                        </button>
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="w-8 h-8 rounded-full border border-[#0C0C0C]/20 flex items-center justify-center"
                          style={{ color: accent.primary, backgroundColor: accent.softBg }}
                        >
                          <ChevronDown size={15} />
                        </motion.span>
                      </div>
                    </div>
                  </div>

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
                        <div className="pt-5 mt-5 border-t border-[#0C0C0C]/10 grid grid-cols-1 lg:grid-cols-12 gap-6">
                          <div className="lg:col-span-8">
                            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#646973] mb-3 inline-flex items-center gap-1.5">
                              <Sparkles size={11} style={{ color: accent.primary }} />
                              Key Impact &amp; Responsibilities
                            </p>
                            <ul className="space-y-2.5">
                              {exp.responsibilities.map((item, rIdx) => (
                                <motion.li
                                  key={item}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.32, delay: rIdx * 0.06 }}
                                  className="flex items-start gap-2.5 text-[14px] text-[#0C0C0C]/80 leading-relaxed"
                                >
                                  <span
                                    className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                                    style={{ backgroundColor: accent.primary }}
                                  />
                                  <span>{item}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>

                          <div className="lg:col-span-4">
                            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#646973] mb-3">
                              Focus Areas &amp; Tools
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {exp.technologies.map((tech, tIdx) => (
                                <motion.span
                                  key={tech}
                                  initial={{ opacity: 0, scale: 0.88 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ duration: 0.25, delay: tIdx * 0.04 }}
                                  className="px-2.5 py-1 rounded-full text-[11.5px] font-medium"
                                  style={{
                                    backgroundColor: accent.softBg,
                                    color: '#0C0C0C',
                                    border: `1px solid ${accent.primary}33`,
                                  }}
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
