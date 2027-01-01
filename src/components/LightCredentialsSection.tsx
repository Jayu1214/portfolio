'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import {
  experiences,
  education,
  certifications,
  skillGroups,
  type Experience,
} from '@/data/portfolio';
import { DetailModal } from './DetailModal';

export function LightCredentialsSection() {
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);

  return (
    <section
      id="experience"
      className="relative z-20 -mt-12 rounded-t-[40px] sm:rounded-t-[56px] bg-[#f4f3ef] text-[#0c0c0c] pt-24 sm:pt-32 pb-28 sm:pb-36 px-6 sm:px-10 lg:px-14"
    >
      <div className="max-w-7xl mx-auto">
        {/* Career Trajectory */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="eyebrow-dark">03 / Career Trajectory</span>
            <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-medium tracking-[-0.042em] leading-[1.04] text-[#0c0c0c] mt-3">
              Experience <em className="serif-accent-dark">&amp; Impact</em>
            </h2>
          </div>
          <Link
            href="/experience"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0c0c0c]/70 hover:text-[#0c0c0c] transition-colors"
          >
            <span>Full timeline</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="border-t border-black/15">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelectedExp(exp)}
              className="group border-b border-black/15 py-8 sm:py-10 cursor-pointer grid grid-cols-1 lg:grid-cols-[210px_1fr_auto] gap-4 lg:gap-10 items-start hover:bg-black/[0.025] px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors"
            >
              <div>
                <p className="font-mono text-xs text-black/60 tabular-nums">{exp.period}</p>
                <p className="text-xs text-black/45 mt-1">{exp.type} · {exp.location}</p>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-1">
                  <span className="text-sm font-medium text-black/75">{exp.company}</span>
                  {exp.current && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider text-emerald-700 border border-emerald-700/25 bg-emerald-600/10">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                      Current
                    </span>
                  )}
                </div>
                <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.028em] text-[#0c0c0c]">
                  {exp.position}
                </h3>
                <p className="text-sm sm:text-[15px] text-black/60 mt-2 max-w-2xl leading-relaxed">
                  {exp.description}
                </p>
              </div>

              <div className="flex items-center justify-end lg:pt-2">
                <span className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center text-black/60 group-hover:bg-[#0c0c0c] group-hover:text-white group-hover:border-[#0c0c0c] transition-all duration-300">
                  <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Capabilities Matrix */}
        <div className="mt-24 sm:mt-32">
          <span className="eyebrow-dark">04 / Capabilities</span>
          <h2 className="text-[clamp(2rem,4.5vw,3.4rem)] font-medium tracking-[-0.04em] leading-[1.06] text-[#0c0c0c] mt-3 mb-12">
            Technical &amp; Consulting <em className="serif-accent-dark">Stack</em>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-t border-black/15 pt-10">
            {skillGroups.map((group) => (
              <div key={group.id}>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-black/50 mb-4">
                  {group.title}
                </h3>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-[15px] text-black/80 border-b border-black/[0.08] pb-2 hover:text-black hover:pl-1 transition-all"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="mt-24 sm:mt-32 grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div>
            <span className="eyebrow-dark">05 / Academic Foundation</span>
            <div className="mt-6 border-t border-black/15 divide-y divide-black/15">
              {education.map((edu) => (
                <div key={edu.id} className="py-7">
                  <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                    <h3 className="text-lg font-medium text-[#0c0c0c]">
                      {edu.degree} — {edu.field}
                    </h3>
                    <span className="font-mono text-xs text-black/50">{edu.period}</span>
                  </div>
                  <p className="text-sm text-black/60">{edu.institution}</p>
                  <p className="font-mono text-xs font-medium text-black/80 mt-2.5">{edu.score}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="eyebrow-dark">06 / Certifications &amp; Service</span>
            <div className="mt-6 border-t border-black/15 divide-y divide-black/15">
              {certifications.map((cert) => (
                <div key={cert.id} className="py-7">
                  <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                    <h3 className="text-lg font-medium text-[#0c0c0c]">{cert.name}</h3>
                    <span className="font-mono text-xs text-black/50">{cert.period}</span>
                  </div>
                  <p className="text-sm text-black/60">{cert.issuer}</p>
                  <p className="text-xs text-black/50 mt-2">{cert.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <DetailModal experience={selectedExp} onClose={() => setSelectedExp(null)} />
    </section>
  );
}
