'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { education, certifications, skillGroups } from '@/data/portfolio';
import { ArrowLeft, GraduationCap, Award, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export default function EducationPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>

          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-primary">
              Academic &amp; Professional Credentials
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mt-2 mb-4 text-gradient">
              Education, Certifications &amp; Service
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Computer Science engineering background complemented by cybersecurity certifications,
              networking credentials, and community service learning.
            </p>
          </div>

          {/* Education */}
          <section className="mb-14">
            <h2 className="text-sm font-mono uppercase tracking-wider text-primary flex items-center gap-2 mb-6">
              <GraduationCap size={18} /> Academic Foundation
            </h2>
            <div className="space-y-6">
              {education.map((edu, idx) => (
                <motion.article
                  key={edu.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="card p-6 sm:p-8"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold">
                        {edu.degree} — {edu.field}
                      </h3>
                      <p className="text-primary font-medium mt-1">{edu.institution}</p>
                    </div>
                    <div className="flex flex-col sm:items-end gap-1 text-xs font-mono">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-primary/10 text-primary">
                        <Calendar size={13} /> {edu.period}
                      </span>
                      <span className="inline-flex items-center gap-1 text-muted-foreground">
                        <MapPin size={12} /> {edu.location}
                      </span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold">
                      {edu.score}
                    </span>
                  </div>

                  <p className="text-muted-foreground text-sm sm:text-base mb-4">
                    {edu.description}
                  </p>

                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {edu.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 size={15} className="text-primary mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </section>

          {/* Certifications & Service */}
          <section className="mb-14">
            <h2 className="text-sm font-mono uppercase tracking-wider text-primary flex items-center gap-2 mb-6">
              <Award size={18} /> Certifications &amp; Community Service
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  className="card p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-mono text-primary">{cert.period}</span>
                    <h3 className="text-lg font-bold mt-1 mb-1">{cert.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{cert.issuer}</p>
                  </div>
                  <p className="text-xs font-mono text-foreground/80 pt-3 border-t border-border">
                    {cert.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Skills Overview */}
          <section>
            <h2 className="text-sm font-mono uppercase tracking-wider text-primary mb-6">
              Core Skill Domains
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skillGroups.map((group) => (
                <div key={group.id} className="card p-6">
                  <h3 className="font-bold text-lg mb-3">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 rounded-md bg-muted/60 border border-border text-xs font-mono"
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
    </div>
  );
}
