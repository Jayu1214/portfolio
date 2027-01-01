'use client';

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Github, Shield, Terminal, Network } from 'lucide-react';
import { projects, type Project } from '@/data/portfolio';
import { DetailModal } from './DetailModal';

function ShieldVisual() {
  return (
    <div className="h-full min-h-[260px] rounded-[28px] border border-[#D7E2EA]/25 bg-[#121212] p-6 flex flex-col justify-between font-mono text-xs overflow-hidden relative">
      <div className="flex items-center justify-between text-[#BBCCD7]">
        <span className="inline-flex items-center gap-2">
          <Shield size={13} style={{ color: '#B600A8' }} /> shield.guardrail
        </span>
        <span className="text-[10px] px-2.5 py-0.5 rounded-full border border-[#B600A8]/50 bg-[#18011F] text-[#D7E2EA]">
          LIVE POLICY
        </span>
      </div>

      <div className="space-y-3 my-6">
        {[
          { label: 'Prompt Injection Check', status: 'PASS', w: '96%' },
          { label: 'Content Safety Classifier', status: 'ACTIVE', w: '88%' },
          { label: 'Policy Risk Score', status: 'LOW', w: '14%' },
        ].map((row, idx) => (
          <div key={row.label} className="space-y-1.5">
            <div className="flex justify-between text-[11px] text-[#D7E2EA]">
              <span>{row.label}</span>
              <span className="text-[#BBCCD7]">{row.status}</span>
            </div>
            <div className="h-2 rounded-full bg-[#D7E2EA]/12 overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                whileInView={{ width: row.w }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.15 * idx, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(123deg, #B600A8 0%, #7621B0 55%, #BE4C00 100%)',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="text-[11px] text-[#646973] border-t border-[#D7E2EA]/12 pt-3">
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
    <div className="h-full min-h-[260px] rounded-[28px] border border-[#D7E2EA]/25 bg-[#121212] p-6 flex flex-col justify-between font-mono text-xs overflow-hidden">
      <div className="flex items-center justify-between text-[#BBCCD7]">
        <span className="inline-flex items-center gap-2">
          <Terminal size={13} style={{ color: '#BE4C00' }} /> easy-installer
        </span>
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#B600A8' }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#7621B0' }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#BE4C00' }} />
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
                ? 'text-white'
                : idx === lines.length - 1
                ? 'jack-gradient-text font-semibold'
                : 'text-[#D7E2EA]/75'
            }
          >
            {line}
          </motion.p>
        ))}
      </div>

      <div className="text-[11px] text-[#646973] border-t border-[#D7E2EA]/12 pt-3">
        Resilient cross-platform provisioning CLI
      </div>
    </div>
  );
}

function NetworkVisual() {
  const bars = [28, 44, 34, 62, 48, 86, 52, 40, 74, 36, 92, 58, 42, 66, 38];
  return (
    <div className="h-full min-h-[260px] rounded-[28px] border border-[#D7E2EA]/25 bg-[#121212] p-6 flex flex-col justify-between font-mono text-xs overflow-hidden">
      <div className="flex items-center justify-between text-[#BBCCD7]">
        <span className="inline-flex items-center gap-2">
          <Network size={13} style={{ color: '#7621B0' }} /> pcap.analyzer
        </span>
        <span className="text-[10px] px-2.5 py-0.5 rounded-full border border-[#7621B0]/50 bg-[#18011F] text-[#D7E2EA]">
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
            className="flex-1 rounded-t-sm"
            style={{
              background:
                h > 80
                  ? 'linear-gradient(180deg, #B600A8 0%, #BE4C00 100%)'
                  : 'linear-gradient(180deg, #7621B0 0%, #18011F 100%)',
            }}
          />
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#646973] border-t border-[#D7E2EA]/12 pt-3">
        <span>Traffic spikes flagged automatically</span>
        <span className="text-[#D7E2EA]">PCAP</span>
      </div>
    </div>
  );
}

function ProjectCardVisual({ id }: { id: string }) {
  if (id === 'the-shield-llm') return <ShieldVisual />;
  if (id === 'easy-installer') return <InstallerVisual />;
  return <NetworkVisual />;
}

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
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);

  return (
    <div className="sticky top-0 min-h-[82vh] sm:min-h-[88vh] flex items-start justify-center pt-24 sm:pt-28 px-4 sm:px-8">
      <motion.article
        style={{ scale, top: `${index * 28}px` }}
        onClick={() => onSelect(project)}
        className="relative origin-top overflow-hidden w-full max-w-6xl rounded-[36px] sm:rounded-[48px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-6 sm:p-10 lg:p-12 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)] cursor-pointer group"
      >
        {/* Top gradient line from ContactButton */}
        <div
          className="absolute inset-x-0 top-0 h-1.5"
          style={{
            background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
          }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="hero-heading font-black text-4xl sm:text-5xl leading-none tabular-nums">
                  0{index + 1}
                </span>
                <span className="w-8 h-[1px] bg-[#D7E2EA]/30" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#BBCCD7]">
                  {project.category}
                </span>
                <span className="font-mono text-[11px] text-[#646973] ml-auto">
                  {project.period}
                </span>
              </div>

              <h3 className="text-[clamp(1.75rem,3.6vw,2.9rem)] font-bold uppercase tracking-[-0.02em] leading-[1.06] text-white">
                {project.title}
              </h3>

              <p className="text-[15px] sm:text-[16.5px] text-[#D7E2EA]/75 leading-relaxed mt-4 max-w-xl">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-3 py-1 rounded-full border border-[#D7E2EA]/25 bg-[#121212] text-[#D7E2EA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-8 pt-6 border-t border-[#D7E2EA]/15">
              <span className="jack-live-btn px-6 py-2.5 text-xs">
                <span>Live Project</span>
                <ArrowUpRight size={14} />
              </span>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-sm text-[#BBCCD7] hover:text-white transition-colors ml-auto"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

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
      className="relative z-10 -mt-10 sm:-mt-12 rounded-t-[40px] sm:rounded-t-[60px] bg-[#0C0C0C] pt-24 sm:pt-32 pb-28 sm:pb-36"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 mb-6 text-center">
        <span className="eyebrow">02 / Selected Work</span>
        <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(3.2rem,11vw,8.5rem)] mt-3">
          Projects
        </h2>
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
