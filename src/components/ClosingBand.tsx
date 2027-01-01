'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { ArrowUpRight, Copy, Check, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { Magnetic } from './Magnetic';

// Exact verified background video URL from claude-skill/media/MEDIA.md (#8 Circuit Glow)
const CIRCUIT_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_084718_72a17915-4964-4059-afcd-22d59399b72e.mp4';

export function ClosingBand() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard
      .writeText(profile.email)
      .then(() => {
        setCopied(true);
        toast.success('Email copied to clipboard');
        setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => toast.error('Could not copy email'));
  };

  return (
    <section
      id="contact"
      className="relative bg-[#0C0C0C] text-[#D7E2EA] pt-32 sm:pt-40 pb-10 overflow-hidden"
    >
      {/* Verified #8 Circuit Glow Video + claude-skill ContactButton gradient wash */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-45">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover object-center"
        >
          <source src={CIRCUIT_VIDEO_URL} type="video/mp4" />
        </video>
        <div
          className="absolute inset-0 mix-blend-color"
          style={{
            background:
              'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, #0C0C0C 0%, rgba(12,12,12,0.45) 40%, rgba(12,12,12,0.78) 78%, #0C0C0C 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 text-center">
        <span className="eyebrow">07 / Let&apos;s Connect</span>
        <h2 className="hero-heading font-black uppercase tracking-tight leading-[0.95] text-[clamp(2.8rem,8.5vw,6.8rem)] mt-4">
          Let&apos;s build together
        </h2>
        <p className="text-[15.5px] sm:text-[17.5px] text-[#D7E2EA]/75 max-w-xl mx-auto mt-6 leading-relaxed">
          Open to Workforce Management consulting discussions, Enterprise SaaS roles,
          AI safety research, and high-impact engineering collaborations.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <Magnetic>
            <Link
              href="/contact"
              className="jack-contact-btn px-10 py-4 text-xs sm:text-sm md:text-base"
            >
              <span>Contact Me</span>
              <ArrowUpRight size={16} />
            </Link>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              onClick={copyEmail}
              className="jack-live-btn px-7 py-3.5 text-xs sm:text-sm"
            >
              {copied ? <Check size={15} /> : <Copy size={14} />}
              <span>{copied ? 'Email Copied' : profile.email}</span>
            </button>
          </Magnetic>
        </div>

        <div className="flex items-center justify-center gap-3 mt-10">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-11 h-11 rounded-full border-2 border-[#D7E2EA]/35 bg-[#0C0C0C]/70 flex items-center justify-center text-[#D7E2EA] hover:border-[#B600A8] hover:text-white transition-all"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-11 h-11 rounded-full border-2 border-[#D7E2EA]/35 bg-[#0C0C0C]/70 flex items-center justify-center text-[#D7E2EA] hover:border-[#7621B0] hover:text-white transition-all"
          >
            <Github size={17} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email Jay Trivedi"
            className="w-11 h-11 rounded-full border-2 border-[#D7E2EA]/35 bg-[#0C0C0C]/70 flex items-center justify-center text-[#D7E2EA] hover:border-[#BE4C00] hover:text-white transition-all"
          >
            <Mail size={17} />
          </a>
        </div>
      </div>

      <div className="relative z-10 mt-24 sm:mt-32 px-4 sm:px-8 select-none overflow-hidden">
        <p className="text-center font-black uppercase tracking-[-0.05em] leading-[0.82] text-[clamp(3.2rem,14.5vw,14rem)] hero-heading opacity-25 whitespace-nowrap">
          JAY TRIVEDI
        </p>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-8 mt-6 border-t border-[#D7E2EA]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#646973]">
        <span>© {new Date().getFullYear()} Jay Trivedi · Pune, Maharashtra, India</span>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 text-[#D7E2EA] hover:text-white transition-colors"
        >
          Back to top <ArrowUp size={13} />
        </a>
      </div>
    </section>
  );
}
