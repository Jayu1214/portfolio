'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { profile } from '@/data/portfolio';

const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_135039_b04d00db-6ee2-4e2a-a7f5-b2dfd3d24fd2.mp4';

export function HeroSection() {
  const [videoReady, setVideoReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (v && v.readyState >= 2) {
      setVideoReady(true);
    }
  }, []);

  const copyEmail = () => {
    navigator.clipboard
      .writeText(profile.email)
      .then(() => {
        setCopied(true);
        toast.success('Email copied to clipboard');
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => toast.error('Could not copy email'));
  };

  return (
    <section
      id="top"
      className="relative w-full min-h-[100vh] min-h-[100dvh] flex flex-col justify-between bg-black overflow-hidden"
    >
      {/* Full-bleed Monochrome 3D Particle Wave Video */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          className={`w-full h-full object-cover object-[50%_40%] opacity-0 ${
            videoReady ? 'hero-video-ready' : ''
          }`}
          style={{ filter: 'contrast(1.06) brightness(0.9)' }}
        >
          <source src={HERO_VIDEO_URL} type="video/mp4" />
        </video>

        {/* Seamless Edge-Blend Scrim (no flat black wash) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 42%, transparent 25%, rgba(0,0,0,0.68) 85%, #000000 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[56%]"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.58) 42%, rgba(0,0,0,0.92) 82%, #000000 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-28"
          style={{
            background:
              'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.72) 100%)',
          }}
        />
      </div>

      {/* Top Spacer for fixed header */}
      <div className="h-[72px] shrink-0" />

      {/* Bottom-Centered Editorial Hero Copy */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-end text-center px-5 sm:px-8 pb-12 sm:pb-16 lg:pb-20">
        <div className="max-w-[920px] w-full flex flex-col items-center">
          {/* Status Badge */}
          <div
            className="status-badge animate-soft-rise mb-6"
            style={{ animationDelay: '0.18s' }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]" />
            <span>Solution Consultant · Workforce Management at UKG</span>
          </div>

          {/* Masked Editorial Headline */}
          <h1 className="text-[clamp(2.4rem,6vw,4.9rem)] font-medium tracking-[-0.045em] leading-[1.06] text-white hero-display-shadow">
            <span className="block overflow-hidden pb-1">
              <span
                className="block animate-mask-rise"
                style={{ animationDelay: '0.32s' }}
              >
                Aligning <em className="serif-accent">Workforce</em>
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span
                className="block animate-mask-rise"
                style={{ animationDelay: '0.48s' }}
              >
                Strategy with Code.
              </span>
            </span>
          </h1>

          {/* Concise Subheadline */}
          <p
            className="animate-soft-rise max-w-[520px] text-[15.5px] sm:text-[17px] text-[#9a9a9a] font-normal leading-[1.58] tracking-[-0.015em] mt-5 hero-body-shadow"
            style={{ animationDelay: '0.68s' }}
          >
            I&apos;m {profile.name} — bridging enterprise SaaS consulting at UKG with
            hands-on engineering in AI safety, machine learning, and cybersecurity.
          </p>

          {/* Dual Machined CTAs */}
          <div
            className="animate-soft-rise flex flex-col sm:flex-row items-center justify-center gap-3 mt-8 w-full sm:w-auto"
            style={{ animationDelay: '0.84s' }}
          >
            <Link href="/projects" className="btn-solid w-full sm:w-auto !h-[46px] !px-6">
              <span>Explore Selected Work</span>
              <ArrowUpRight size={15} />
            </Link>
            <button
              type="button"
              onClick={copyEmail}
              className="btn-ghost w-full sm:w-auto !h-[46px] !px-6"
            >
              {copied ? <Check size={15} /> : <Copy size={14} />}
              <span>{copied ? 'Email Copied' : profile.email}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Pinned Proof Strip */}
      <div
        className="relative z-10 border-t border-white/[0.09] bg-black/50 backdrop-blur-sm animate-soft-rise"
        style={{ animationDelay: '1.0s' }}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#d4d4d4] font-normal tracking-[-0.01em]">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] text-white/40">01</span>
            <span>Intern → Full-Time Solution Consultant at UKG</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] text-white/40">02</span>
            <span>95% install success rate · Easy-Installer CLI</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] text-white/40">03</span>
            <span>B.Tech CS · SIT Pune · Based in India</span>
          </div>
        </div>
      </div>
    </section>
  );
}
