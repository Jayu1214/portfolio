'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  Linkedin,
  Github,
  Download,
} from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { profile } from '@/data/portfolio';

export default function ContactPage() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopy = (value: string, key: string, label: string) => {
    navigator.clipboard
      .writeText(value)
      .then(() => {
        setCopiedKey(key);
        toast.success(`${label} copied to clipboard`);
        setTimeout(() => setCopiedKey(null), 1800);
      })
      .catch(() => toast.error(`Could not copy ${label}`));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Hi Jay,%0D%0A%0D%0A${encodeURIComponent(
      formData.message
    )}%0D%0A%0D%0A---%0D%0AFrom: ${encodeURIComponent(formData.name)} (${encodeURIComponent(
      formData.email
    )})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${body}`;
    toast.success('Opening your email client...');
  };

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
            <span className="eyebrow">Direct Channels</span>
            <h1 className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-medium tracking-[-0.045em] leading-[1.04] text-white mt-3">
              Get in <em className="serif-accent">Touch</em>
            </h1>
            <p className="text-white/55 text-base sm:text-lg mt-5 leading-relaxed max-w-2xl">
              Interested in discussing Workforce Management, Enterprise SaaS consulting, AI
              safety, or engineering collaborations? Reach out directly below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            {/* Left: Direct Channels */}
            <div className="lg:col-span-2 divide-y divide-white/[0.1] border-t border-b border-white/[0.1]">
              <div className="py-5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/40">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm text-white hover:text-white/80 truncate block mt-1"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.email, 'email', 'Email')}
                  className="p-2 rounded-md border border-white/12 text-white/55 hover:text-white hover:border-white/35 transition-colors shrink-0"
                  aria-label="Copy email"
                >
                  {copiedKey === 'email' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              <div className="py-5 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/40">
                    Phone
                  </p>
                  <a
                    href={`tel:${profile.phone.replace(/-/g, '')}`}
                    className="text-sm text-white hover:text-white/80 block mt-1 tabular-nums"
                  >
                    {profile.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.phone, 'phone', 'Phone number')}
                  className="p-2 rounded-md border border-white/12 text-white/55 hover:text-white hover:border-white/35 transition-colors shrink-0"
                  aria-label="Copy phone number"
                >
                  {copiedKey === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              <div className="py-5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/40">
                  Location
                </p>
                <p className="text-sm text-white mt-1">{profile.location}</p>
              </div>

              <div className="py-6 space-y-3">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/40">
                  Profiles &amp; Resume
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 text-xs text-white/80 hover:text-white hover:border-white/40 transition-colors"
                  >
                    <Linkedin size={13} /> LinkedIn <ArrowUpRight size={11} />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 text-xs text-white/80 hover:text-white hover:border-white/40 transition-colors"
                  >
                    <Github size={13} /> GitHub <ArrowUpRight size={11} />
                  </a>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Jay_Trivedi_Solution_Consultant_Resume.pdf"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 text-xs text-white/80 hover:text-white hover:border-white/40 transition-colors"
                  >
                    <Download size={13} /> Resume PDF
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Minimal Message Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-3 surface-panel p-7 sm:p-9 space-y-6"
            >
              <h2 className="text-xl font-medium tracking-[-0.02em] text-white">
                Send a message
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="eyebrow block mb-2">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Mercer"
                    className="w-full px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-white/30 focus:border-white/50 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="eyebrow block mb-2">
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-white/30 focus:border-white/50 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="eyebrow block mb-2">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="WFM Solution Consulting / Collaboration"
                  className="w-full px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-white/30 focus:border-white/50 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="eyebrow block mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details about the opportunity, project, or inquiry..."
                  className="w-full px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-white/30 focus:border-white/50 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button type="submit" className="btn-solid w-full !h-[46px]">
                <Send size={14} />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
