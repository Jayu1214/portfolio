'use client';

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Github, Shield, Terminal, Network } from 'lucide-react';
import { projects, type Project } from '@/data/portfolio';
import { DetailModal } from './DetailModal';

function ShieldVisual() {
  return (
    <div className="h-full min-h-[260px] rounded-[24px] border border-emerald-400/25 bg-[#051013] p-6 flex flex-col justify-between font-mono text-xs overflow-hidden relative">
      <div className="flex items-center justify-between text-emerald-200/75">
        <span className="inline-flex items-center gap-2">
          <Shield size={13} className="text-emerald-400" /> shield.guardrail
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
          LIVE POLICY
        </span>
      </div>

      <div className="space-y-3 my-6">
        {[
          { label: 'Prompt Injection Check', status: 'PASS', w: '96%', grad: 'from-emerald-500 to-cyan-400' },
          { label: 'Content Safety Classifier', status: 'ACTIVE', w: '88%', grad: 'from-cyan-500 to-sky-400' },
          { label: 'Policy Risk Score', status: 'LOW', w: '14%', grad: 'from-emerald-400 to-teal-300' },
        ].map((row, idx) => (
          <div key={row.label} className="space-y-1.5">
            <div className="flex justify-between text-[11px] text-slate-200">
              <span>{row.label}</span>
              <span className="text-emerald-300">{row.status}</span>
            </div>
            <div className="h-2 rounded-full bg-white/[0.08] overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                whileInView={{ width: row.w }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.15 * idx, ease: [0.22, 1, 0.36, 1] }}
                className={`h-full rounded-full bg-gradient-to-r ${row.grad}`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="text-[11px] text-emerald-200/60 border-t border-emerald-400/15 pt-3">
        Evaluating prompts &amp; outputs in real time
      </div>
    </div>
  );
}

function InstallerVisual() {
  const lines = [
    '$ easy-installer bootstrap --profile dev',
    '[ok] Detected OS: macOS / Linux / Windows',
    '[ok] Verified checksums & dependencies',
    '[ok] Structured logs written -> install.log',
    '[done] Success rate across targets: 95%',
  ];
  return (
    <div className="h-full min-h-[260px] rounded-[24px] border border-amber-400/25 bg-[#120c06] p-6 flex flex-col justify-between font-mono text-xs overflow-hidden">
      <div className="flex items-center justify-between text-amber-200/75">
        <span className="inline-flex items-center gap-2">
          <Terminal size={13} className="text-amber-400" /> easy-installer
        </span>
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
      </div>

      <div className="space-y-2.5 my-6">
        {lines.map((line, idx) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.12 * idx }}
            className={
              idx === 0
                ? 'text-amber-200'
                : idx === lines.length - 1
                ? 'text-emerald-300'
                : 'text-slate-300/85'
            }
          >
            {line}
          </motion.p>
        ))}
      </div>

      <div className="text-[11px] text-amber-200/60 border-t border-amber-400/15 pt-3">
        Resilient cross-platform provisioning CLI
      </div>
    </div>
  );
}

function NetworkVisual() {
  const bars = [28, 44, 34, 62, 48, 86, 52, 40, 74, 36, 92, 58, 42, 66, 38];
  return (
    <div className="h-full min-h-[260px] rounded-[24px] border border-indigo-400/25 bg-[#080a1d] p-6 flex flex-col justify-between font-mono text-xs overflow-hidden">
      <div className="flex items-center justify-between text-indigo-200/75">
        <span className="inline-flex items-center gap-2">
          <Network size={13} className="text-indigo-400" /> pcap.analyzer
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded-full border border-indigo-400/40 bg-indigo-500/15 text-indigo-200">
          WIRESHARK
        </span>
      </div>

      <div className="flex items-end justify-between gap-1.5 h-28 my-6 px-1">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: '12%' }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{
              duration: 0.75,
              delay: i * 0.035,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`flex-1 rounded-t-sm ${
              h > 80
                ? 'bg-gradient-to-t from-violet-500 to-cyan-300'
                : 'bg-gradient-to-t from-indigo-600/60 to-indigo-400/70'
            }`}
          />
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] text-indigo-200/65 border-t border-indigo-400/15 pt-3">
        <span>Traffic spikes flagged automatically</span>
        <span className="text-cyan-300">PCAP</span>
      </div>
    </div>
  );
}

function ProjectCardVisual({ id }: { id: string }) {
  if (id === 'the-shield-llm') return <ShieldVisual />;
  if (id === 'easy-installer') return <InstallerVisual />;
  return <NetworkVisual />;
}

const CARD_THEMES = [
  {
    border: 'border-emerald-400/25 hover:border-emerald-400/55',
    bg: 'bg-gradient-to-br from-[#071518] via-[#09121e] to-[#0a0f1f]',
    topBar: 'from-emerald-400 via-teal-400 to-cyan-400',
    badge: 'text-emerald-300',
    chip: 'border-emerald-400/25 bg-emerald-500/10 text-emerald-100',
  },
  {
    border: 'border-amber-400/25 hover:border-amber-400/55',
    bg: 'bg-gradient-to-br from-[#17110a] via-[#12101a] to-[#0b0d1b]',
    topBar: 'from-amber-400 via-orange-400 to-rose-400',
    badge: 'text-amber-300',
    chip: 'border-amber-400/25 bg-amber-500/10 text-amber-100',
  },
  {
    border: 'border-indigo-400/25 hover:border-indigo-400/55',
    bg: 'bg-gradient-to-br from-[#0e1028] via-[#0d0f24] to-[#090c1c]',
    topBar: 'from-indigo-400 via-violet-400 to-cyan-400',
    badge: 'text-indigo-300',
    chip: 'border-indigo-400/25 bg-indigo-500/10 text-indigo-100',
  },
];

function StackCard({
  project,
  index,
  total,
  progress,
  onSelect,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onSelect: (p: Project) => void;
}) {
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const theme = CARD_THEMES[index % CARD_THEMES.length];

  return (
    <div className="sticky top-0 min-h-[82vh] sm:min-h-[88vh] flex items-start justify-center pt-24 sm:pt-28 px-4 sm:px-8">
      <motion.article
        style={{ scale, top: `${index * 24}px` }}
        onClick={() => onSelect(project)}
        className={`relative origin-top overflow-hidden w-full max-w-6xl rounded-[32px] sm:rounded-[40px] border p-6 sm:p-10 lg:p-12 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.92)] cursor-pointer group transition-colors ${theme.border} ${theme.bg}`}
      >
        <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${theme.topBar}`} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left copy */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  0{index + 1} / 0{total}
                </span>
                <span className="w-6 h-px bg-white/20" />
                <span className={`font-mono text-[11px] uppercase tracking-[0.18em] ${theme.badge}`}>
                  {project.category}
                </span>
                <span className="font-mono text-[11px] text-slate-400 ml-auto">
                  {project.period}
                </span>
              </div>

              <h3 className="text-[clamp(1.75rem,3.6vw,2.9rem)] font-medium tracking-[-0.035em] leading-[1.08] text-white">
                {project.title}
              </h3>

              <p className="text-[15px] sm:text-[16.5px] text-slate-300/85 leading-relaxed mt-4 max-w-xl">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className={`font-mono text-[11px] px-3 py-1 rounded-full border ${theme.chip}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-8 pt-6 border-t border-white/[0.1]">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-white group-hover:translate-x-0.5 transition-transform">
                <span>Inspect case study</span>
                <ArrowUpRight size={15} className={theme.badge} />
              </span>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors ml-auto"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right animated mockup */}
          <div className="lg:col-span-5">
            <ProjectCardVisual id={project.id} />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function StackingProjects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Project | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-[#060711] pt-24 sm:pt-32 pb-28 sm:pb-36"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="eyebrow">02 / Engineered Systems</span>
          <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-medium tracking-[-0.042em] leading-[1.04] text-white mt-3">
            Selected <em className="serif-accent">Work</em>
          </h2>
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-sky-300/70">
          Scroll to stack cards ↓
        </p>
      </div>

      <div>
        {projects.map((project, idx) => (
          <StackCard
            key={project.id}
            project={project}
            index={idx}
            total={projects.length}
            progress={scrollYProgress}
            onSelect={setSelected}
          />
        ))}
      </div>

      <DetailModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
