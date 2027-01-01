'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import {
  education,
  certifications,
  type Experience,
} from '@/data/portfolio';
import { DetailModal } from './DetailModal';
import { ExperienceTimeline } from './ExperienceTimeline';
import { InteractiveStack } from './InteractiveStack';

export function LightCredentialsSection() {
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);

  return (
    <section
      id="experience"
      className="relative z-20 -mt-12 rounded-t-[40px] sm:rounded-t-[56px] bg-[#f7f6f2] text-slate-950 pt-24 sm:pt-32 pb-28 sm:pb-36 px-6 sm:px-10 lg:px-14 overflow-x-clip"
    >
      {/* Subtle pastel aurora washes on warm paper background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-[40px] sm:rounded-t-[56px]">
        <div className="absolute -top-24 right-[-60px] w-[420px] h-[420px] rounded-full bg-indigo-200/45 blur-[110px]" />
        <div className="absolute top-[32%] -left-24 w-[440px] h-[440px] rounded-full bg-emerald-200/40 blur-[120px]" />
        <div className="absolute top-[60%] right-[10%] w-[380px] h-[380px] rounded-full bg-cyan-200/40 blur-[110px]" />
        <div className="absolute bottom-[-80px] left-[25%] w-[420px] h-[420px] rounded-full bg-amber-200/35 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* 03 / Experience & Impact — Scroll-linked gradient timeline */}
        <ExperienceTimeline onSelect={setSelectedExp} />

        {/* 04 / Technical & Consulting Stack — Filterable spotlight bento & dual marquee */}
        <InteractiveStack />

        {/* 05 & 06 / Education & Certifications */}
        <div className="mt-28 sm:mt-36 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <span className="eyebrow-dark inline-flex items-center gap-2">
              <GraduationCap size={14} className="text-indigo-600" />
              05 / Academic Foundation
            </span>
            <div className="mt-6 space-y-4">
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_8px_24px_-14px_rgba(15,23,42,0.12)] hover:border-indigo-300 transition-colors relative overflow-hidden"
                >
                  <div
                    className={`absolute inset-y-0 left-0 w-1.5 ${
                      idx === 0
                        ? 'bg-gradient-to-b from-indigo-500 to-cyan-500'
                        : 'bg-gradient-to-b from-sky-500 to-emerald-500'
                    }`}
                  />
                  <div className="pl-2">
                    <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                      <h3 className="text-lg font-semibold text-slate-950">
                        {edu.degree} — {edu.field}
                      </h3>
                      <span className="font-mono text-xs text-slate-500 whitespace-nowrap">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">{edu.institution}</p>
                    <span className="inline-flex mt-3 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 font-mono text-xs font-semibold text-indigo-700">
                      {edu.score}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <span className="eyebrow-dark inline-flex items-center gap-2">
              <Award size={14} className="text-emerald-600" />
              06 / Certifications &amp; Service
            </span>
            <div className="mt-6 space-y-4">
              {certifications.map((cert, idx) => {
                const accents = [
                  'from-emerald-500 to-teal-500',
                  'from-cyan-500 to-blue-500',
                  'from-amber-500 to-orange-500',
                ];
                return (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_8px_24px_-14px_rgba(15,23,42,0.12)] hover:border-emerald-300 transition-colors relative overflow-hidden"
                  >
                    <div
                      className={`absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b ${
                        accents[idx % accents.length]
                      }`}
                    />
                    <div className="pl-2">
                      <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                        <h3 className="text-lg font-semibold text-slate-950">{cert.name}</h3>
                        <span className="font-mono text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                          {cert.period}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-slate-700">{cert.issuer}</p>
                      <p className="text-xs text-slate-500 mt-1.5">{cert.detail}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <DetailModal experience={selectedExp} onClose={() => setSelectedExp(null)} />
    </section>
  );
}
