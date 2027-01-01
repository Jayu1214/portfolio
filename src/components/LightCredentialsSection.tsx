'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { education, certifications, type Experience } from '@/data/portfolio';
import { DetailModal } from './DetailModal';
import { ExperienceTimeline } from './ExperienceTimeline';
import { InteractiveStack } from './InteractiveStack';

export function LightCredentialsSection() {
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);

  return (
    <section
      id="experience"
      className="relative z-10 rounded-t-[40px] sm:rounded-t-[60px] bg-[#FFFFFF] text-[#0C0C0C] pt-24 sm:pt-32 pb-28 sm:pb-36 px-6 sm:px-10 lg:px-14 overflow-x-clip"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        <ExperienceTimeline onSelect={setSelectedExp} />
        <InteractiveStack />

        <div className="mt-28 sm:mt-36 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <span className="eyebrow-dark inline-flex items-center gap-2">
              <GraduationCap size={14} style={{ color: '#B600A8' }} />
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
                  className="rounded-3xl border border-[#0C0C0C]/15 bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-14px_rgba(12,12,12,0.12)] relative overflow-hidden"
                >
                  <div
                    className="absolute inset-y-0 left-0 w-1.5"
                    style={{
                      background:
                        idx === 0
                          ? 'linear-gradient(180deg, #18011F, #B600A8)'
                          : 'linear-gradient(180deg, #7621B0, #BE4C00)',
                    }}
                  />
                  <div className="pl-2">
                    <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                      <h3 className="text-lg font-bold text-[#0C0C0C]">
                        {edu.degree} — {edu.field}
                      </h3>
                      <span className="font-mono text-xs text-[#646973] whitespace-nowrap">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm text-[#0C0C0C]/70">{edu.institution}</p>
                    <span className="inline-flex mt-3 px-3 py-1 rounded-full bg-[#D7E2EA]/40 border border-[#0C0C0C]/12 font-mono text-xs font-semibold text-[#0C0C0C]">
                      {edu.score}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <span className="eyebrow-dark inline-flex items-center gap-2">
              <Award size={14} style={{ color: '#BE4C00' }} />
              06 / Certifications &amp; Service
            </span>
            <div className="mt-6 space-y-4">
              {certifications.map((cert, idx) => {
                const grads = [
                  'linear-gradient(180deg, #B600A8, #7621B0)',
                  'linear-gradient(180deg, #7621B0, #BE4C00)',
                  'linear-gradient(180deg, #18011F, #BE4C00)',
                ];
                return (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="rounded-3xl border border-[#0C0C0C]/15 bg-[#FFFFFF] p-6 shadow-[0_8px_24px_-14px_rgba(12,12,12,0.12)] relative overflow-hidden"
                  >
                    <div
                      className="absolute inset-y-0 left-0 w-1.5"
                      style={{ background: grads[idx % grads.length] }}
                    />
                    <div className="pl-2">
                      <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                        <h3 className="text-lg font-bold text-[#0C0C0C]">{cert.name}</h3>
                        <span className="font-mono text-xs font-medium text-[#7621B0] bg-[#D7E2EA]/35 border border-[#7621B0]/25 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                          {cert.period}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-[#0C0C0C]/80">{cert.issuer}</p>
                      <p className="text-xs text-[#646973] mt-1.5">{cert.detail}</p>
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
