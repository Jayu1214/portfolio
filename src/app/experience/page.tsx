'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { DetailModal } from '@/components/DetailModal';
import { experiences, type Experience } from '@/data/portfolio';

export default function ExperiencePage() {
  const [selected, setSelected] = useState<Experience | null>(null);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <SiteHeader />

      <main className="flex-1 pt-32 pb-24 px-6 sm:px-10 lg:px-14">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-white/50 hover:text-white mb-10 transition-colors"
          >
            <ArrowLeft size={14} /> Home
          </Link>

          <div className="max-w-3xl mb-14">
            <span className="eyebrow">Career Trajectory</span>
            <h1 className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-medium tracking-[-0.045em] leading-[1.04] text-white mt-3">
              Professional <em className="serif-accent">Experience</em>
            </h1>
            <p className="text-white/55 text-base sm:text-lg mt-5 leading-relaxed max-w-2xl">
              From data science, machine learning, and network systems internships to full-time
              Workforce Management Solution Consulting at UKG.
            </p>
          </div>

          <div className="border-t border-white/[0.12]">
            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelected(exp)}
                className="group border-b border-white/[0.12] py-10 cursor-pointer transition-colors hover:bg-white/[0.02] px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <span className="eyebrow !text-white/70">{exp.company}</span>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider text-emerald-400 border border-emerald-500/30 bg-emerald-500/10">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Current
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl sm:text-[26px] font-medium tracking-[-0.03em] text-white">
                      {exp.position}
                    </h2>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="sm:text-right font-mono text-xs text-white/45">
                      <p className="text-white/75 tabular-nums">{exp.period}</p>
                      <p className="mt-1">{exp.location} · {exp.type}</p>
                    </div>
                    <span className="hidden sm:flex w-10 h-10 rounded-full border border-white/15 items-center justify-center text-white/55 group-hover:text-black group-hover:bg-white group-hover:border-white transition-all duration-300 shrink-0">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>

                <p className="text-white/60 text-[15px] mb-5 max-w-3xl leading-relaxed">
                  {exp.description}
                </p>

                <ul className="space-y-2.5 mb-6 max-w-3xl">
                  {exp.responsibilities.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-white/75 leading-relaxed">
                      <CheckCircle2 size={14} className="text-white/40 mt-1 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] text-white/60 px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.08]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <DetailModal experience={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
