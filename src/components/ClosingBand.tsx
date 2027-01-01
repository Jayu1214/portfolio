'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { ArrowUpRight, Copy, Check, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { Magnetic } from './Magnetic';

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
      className="relative bg-black text-white pt-32 sm:pt-40 pb-10 overflow-hidden"
    >
      {/* Subtle Ambient Circuit Glow Video */}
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
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, #000000 0%, rgba(0,0,0,0.45) 38%, rgba(0,0,0,0.75) 78%, #000000 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 text-center">
        <span className="eyebrow">07 / Let&apos;s Connect</span>
        <h2 className="text-[clamp(2.5rem,7vw,5.6rem)] font-medium tracking-[-0.048em] leading-[1.02] text-white mt-5">
          Let&apos;s build something <em className="serif-accent">remarkable.</em>
        </h2>
        <p className="text-[15.5px] sm:text-[17.5px] text-white/60 max-w-xl mx-auto mt-6 leading-relaxed">
          Open to Workforce Management consulting discussions, Enterprise SaaS roles,
          AI safety research, and high-impact engineering collaborations.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
          <Magnetic>
            <Link href="/contact" className="btn-solid !h-[50px] !px-8 !text-[14px]">
              <span>Start a conversation</span>
              <ArrowUpRight size={15} />
            </Link>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              onClick={copyEmail}
              className="btn-ghost !h-[50px] !px-7 !text-[14px]"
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
            className="w-11 h-11 rounded-full border border-white/20 bg-black/40 backdrop-blur-md flex items-center justify-center text-white/75 hover:text-black hover:bg-white transition-all"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-11 h-11 rounded-full border border-white/20 bg-black/40 backdrop-blur-md flex items-center justify-center text-white/75 hover:text-black hover:bg-white transition-all"
          >
            <Github size={17} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email Jay Trivedi"
            className="w-11 h-11 rounded-full border border-white/20 bg-black/40 backdrop-blur-md flex items-center justify-center text-white/75 hover:text-black hover:bg-white transition-all"
          >
            <Mail size={17} />
          </a>
        </div>
      </div>

      {/* Giant Edge-to-Edge Wordmark Footer */}
      <div className="relative z-10 mt-24 sm:mt-32 px-4 sm:px-8 select-none overflow-hidden">
        <p className="text-center font-semibold tracking-[-0.07em] leading-[0.82] text-[clamp(3.2rem,14.5vw,14rem)] text-white/[0.09] whitespace-nowrap">
          JAY TRIVEDI
        </p>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-8 mt-6 border-t border-white/[0.1] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/45">
        <span>© {new Date().getFullYear()} Jay Trivedi · Pune, Maharashtra, India</span>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 text-white/75 hover:text-white transition-colors"
        >
          Back to top <ArrowUp size={13} />
        </a>
      </div>
    </section>
  );
}
