'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { profile } from '@/data/portfolio';

// Exact verified media URLs from claude-skill/media/MEDIA.md (3d-jack-portfolio-hero #88–#92)
const HERO_3D_MALE_PORTRAIT =
  'https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png';
const ICON_MOON =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png';
const ICON_SMILEY =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png';
const ICON_LEGO =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png';
const ICON_CURSOR =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png';

function Magnet3DCharacter() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0, rx: 0, ry: 0, active: false });

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      setTransform({
        x: nx * 36,
        y: ny * 22,
        ry: nx * 16,
        rx: -ny * 12,
        active: true,
      });
    };

    const onLeave = () => {
      setTransform({ x: 0, y: 0, rx: 0, ry: 0, active: false });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      style={{ perspective: '1100px' }}
      className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 z-10 w-[290px] sm:w-[390px] md:w-[460px] lg:w-[540px] flex justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
        className="w-full"
      >
        <div
          style={{
            transform: `translate3d(${transform.x.toFixed(1)}px, ${transform.y.toFixed(1)}px, 0) rotateX(${transform.rx.toFixed(1)}deg) rotateY(${transform.ry.toFixed(1)}deg)`,
            transition: transform.active
              ? 'transform 0.28s ease-out'
              : 'transform 0.65s ease-in-out',
            transformStyle: 'preserve-3d',
          }}
          className="will-change-transform"
        >
          <motion.img
            src={HERO_3D_MALE_PORTRAIT}
            alt="Jay Trivedi 3D character"
            animate={{
              y: [0, -14, 0],
              rotate: [-1.2, 1.2, -1.2],
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 5.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-full h-auto object-contain select-none drop-shadow-[0_28px_60px_rgba(182,0,168,0.28)]"
          />
        </div>
      </motion.div>
    </div>
  );
}

export function HeroSection() {
  const [copied, setCopied] = useState(false);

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
      className="relative h-screen min-h-[680px] max-h-[1080px] w-full bg-[#0C0C0C] flex flex-col justify-between overflow-hidden pt-[86px] sm:pt-[96px] px-6 md:px-10"
    >
      {/* Subtle radial glow behind 3D character using exact ContactButton gradient hexes from claude-skill */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[760px] h-[520px] sm:h-[680px] rounded-full blur-[130px] opacity-45 z-0"
        style={{
          background:
            'radial-gradient(circle, #B600A8 0%, #7621B0 42%, #BE4C00 78%, transparent 100%)',
        }}
      />

      {/* Decorative Floating 3D Objects from claude-skill 3d-jack-portfolio-hero #89–#92 */}
      <motion.img
        src={ICON_MOON}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 0.9, x: 0, y: [0, -16, 0], rotate: [0, 8, 0] }}
        transition={{
          opacity: { duration: 0.9, delay: 0.3 },
          x: { duration: 0.9, delay: 0.3 },
          y: { duration: 6.2, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 7.4, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="pointer-events-none select-none hidden sm:block absolute top-[22%] left-[3%] lg:left-[6%] w-[90px] md:w-[130px] lg:w-[155px] z-[5] drop-shadow-[0_18px_36px_rgba(0,0,0,0.6)]"
      />

      <motion.img
        src={ICON_LEGO}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 0.9, x: 0, y: [0, 14, 0], rotate: [0, -8, 0] }}
        transition={{
          opacity: { duration: 0.9, delay: 0.4 },
          x: { duration: 0.9, delay: 0.4 },
          y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 6.8, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="pointer-events-none select-none hidden sm:block absolute top-[24%] right-[3%] lg:right-[6%] w-[88px] md:w-[125px] lg:w-[150px] z-[5] drop-shadow-[0_18px_36px_rgba(0,0,0,0.6)]"
      />

      <motion.img
        src={ICON_SMILEY}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 0.85, scale: 1, y: [0, 12, 0], rotate: [-4, 6, -4] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.55 },
          scale: { duration: 0.8, delay: 0.55 },
          y: { duration: 5.4, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 7.2, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="pointer-events-none select-none hidden lg:block absolute bottom-[24%] left-[14%] w-[95px] xl:w-[115px] z-[5]"
      />

      <motion.img
        src={ICON_CURSOR}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 0.9, scale: 1, y: [0, -14, 0], x: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.8, delay: 0.65 },
          scale: { duration: 0.8, delay: 0.65 },
          y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
          x: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="pointer-events-none select-none hidden lg:block absolute bottom-[22%] right-[13%] w-[105px] xl:w-[130px] z-[5]"
      />

      {/* Massive Hero Heading matching 3d-jack-portfolio-hero.md */}
      <div className="relative z-[2] w-full text-center overflow-hidden mt-2 sm:mt-4 md:-mt-2">
        <motion.p
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#D7E2EA]/75 mb-2"
        >
          {'// '}Solution Consultant · Workforce Management @ UKG
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          className="hero-heading font-black uppercase tracking-tight leading-[0.9] whitespace-nowrap w-full text-[clamp(3.6rem,16vw,14.5rem)] select-none"
        >
          Hi, i&apos;m jay
        </motion.h1>
      </div>

      {/* Centered Moving 3D Male Character (claude-skill #88) */}
      <Magnet3DCharacter />

      {/* Bottom Bar matching 3d-jack-portfolio-hero.md */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-end gap-5 pb-7 sm:pb-8 md:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="max-w-[260px] sm:max-w-[300px]"
        >
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-[clamp(0.8rem,1.35vw,1.15rem)]">
            Aligning enterprise workforce strategy with scalable code, AI safety &amp; systems engineering.
          </p>
          <button
            type="button"
            onClick={copyEmail}
            className="mt-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#D7E2EA]/70 hover:text-white transition-colors"
          >
            {copied ? <Check size={13} className="text-[#BBCCD7]" /> : <Copy size={12} />}
            <span>{copied ? 'Copied email' : profile.email}</span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-wrap items-center gap-3"
        >
          <a href="#work" className="jack-live-btn px-6 py-3 sm:px-8 sm:py-3.5 text-xs sm:text-sm">
            <span>Selected Work</span>
          </a>
          <Link
            href="/contact"
            className="jack-contact-btn px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base"
          >
            <span>Contact Me</span>
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
