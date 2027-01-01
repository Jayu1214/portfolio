'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

// Exact verified 3D object URLs from claude-skill/media/MEDIA.md (3d-jack-portfolio-hero #89–#92)
const ICON_MOON =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png';
const ICON_SMILEY =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png';
const ICON_LEGO =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png';
const ICON_CURSOR =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png';

const STATEMENT =
  'With a Computer Science foundation from SIT Pune and hands-on experience progressing from intern to full-time Solution Consultant at UKG, I align enterprise Workforce Management with clarity, build responsible AI guardrails, and solve complex problems with precision.';

function CharSpan({
  char,
  progress,
  range,
}: {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline">
      <span className="opacity-0 select-none">{char}</span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {char}
      </motion.span>
    </span>
  );
}

export function ScrollManifesto() {
  const pRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: pRef,
    offset: ['start 0.85', 'end 0.35'],
  });

  const chars = Array.from(STATEMENT);

  return (
    <section
      id="about"
      className="relative min-h-[85vh] bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 sm:py-32 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* 4 Corner Floating 3D Objects matching 3d-jack-portfolio-hero.md AboutSection */}
      <motion.img
        src={ICON_MOON}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="pointer-events-none select-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[100px] sm:w-[150px] md:w-[200px] animate-float-gentle"
      />
      <motion.img
        src={ICON_SMILEY}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.25 }}
        className="pointer-events-none select-none absolute bottom-[6%] left-[3%] sm:left-[6%] md:left-[9%] w-[90px] sm:w-[130px] md:w-[170px] animate-float-reverse"
      />
      <motion.img
        src={ICON_LEGO}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="pointer-events-none select-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[100px] sm:w-[150px] md:w-[200px] animate-float-reverse"
      />
      <motion.img
        src={ICON_CURSOR}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="pointer-events-none select-none absolute bottom-[6%] right-[3%] sm:right-[6%] md:right-[9%] w-[110px] sm:w-[160px] md:w-[205px] animate-float-gentle"
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto gap-10 sm:gap-14">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(3.2rem,12vw,9.5rem)]"
        >
          About me
        </motion.h2>

        <p
          ref={pRef}
          className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[600px] text-[clamp(1.05rem,2vw,1.35rem)]"
        >
          {chars.map((char, i) => {
            const start = i / chars.length;
            const end = Math.min(start + 1 / chars.length, 1);
            return (
              <CharSpan key={i} char={char} progress={scrollYProgress} range={[start, end]} />
            );
          })}
        </p>

        <Link
          href="/contact"
          className="jack-contact-btn px-10 py-4 text-xs sm:text-sm md:text-base mt-2"
        >
          <span>Contact Me</span>
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
