'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { education, certifications, skillGroups } from '@/data/portfolio';

export default function EducationPage() {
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

          <div className="max-w-3xl mb-16">
            <span className="eyebrow">Academic &amp; Credentials</span>
            <h1 className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-medium tracking-[-0.045em] leading-[1.04] text-white mt-3">
              Education &amp; <em className="serif-accent">Certifications</em>
            </h1>
            <p className="text-white/55 text-base sm:text-lg mt-5 leading-relaxed max-w-2xl">
              Computer Science engineering foundation complemented by cybersecurity
              certifications, networking credentials, and community service learning.
            </p>
          </div>

          {/* Academic Foundation */}
          <section className="mb-20">
            <h2 className="eyebrow mb-6">01 / Academic Foundation</h2>
            <div className="border-t border-white/[0.12]">
              {education.map((edu, idx) => (
                <motion.article
                  key={edu.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="border-b border-white/[0.12] py-9"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-2xl font-medium tracking-[-0.025em] text-white">
                        {edu.degree} — {edu.field}
                      </h3>
                      <p className="text-white/65 mt-1 text-[15px]">{edu.institution}</p>
                    </div>
                    <div className="sm:text-right font-mono text-xs text-white/45">
                      <p className="text-white/75">{edu.period}</p>
                      <p className="mt-1">{edu.location}</p>
                    </div>
                  </div>

                  <p className="inline-block font-mono text-xs text-emerald-400 border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 rounded-full mb-5">
                    {edu.score}
                  </p>

                  <p className="text-white/60 text-[15px] leading-relaxed mb-5 max-w-3xl">
                    {edu.description}
                  </p>

                  <ul className="space-y-2.5 max-w-3xl">
                    {edu.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-white/75 leading-relaxed">
                        <CheckCircle2 size={14} className="text-white/40 mt-1 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section className="mb-20">
            <h2 className="eyebrow mb-6">02 / Certifications &amp; Service</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="surface-panel p-7 flex flex-col justify-between min-h-[210px]"
                >
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
                      {cert.period}
                    </span>
                    <h3 className="text-lg font-medium text-white mt-2 leading-snug">
                      {cert.name}
                    </h3>
                    <p className="text-sm text-white/55 mt-1">{cert.issuer}</p>
                  </div>
                  <p className="font-mono text-xs text-white/65 pt-4 mt-6 border-t border-white/[0.08]">
                    {cert.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Core Skill Domains */}
          <section>
            <h2 className="eyebrow mb-8">03 / Core Skill Domains</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-white/[0.12] pt-10">
              {skillGroups.map((group) => (
                <div key={group.id}>
                  <h3 className="text-lg font-medium text-white mb-4">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-[11.5px] text-white/75 px-3 py-1.5 rounded-md bg-white/[0.03] border border-white/[0.1]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
