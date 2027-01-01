import Link from 'next/link';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { profile } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-white tracking-[-0.015em]">
            {profile.name}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45 mt-1">
            © {new Date().getFullYear()} · Solution Consultant (WFM &amp; SaaS) · Pune, IN
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-white/60">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-white transition-colors"
          >
            LinkedIn <ArrowUpRight size={12} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-white transition-colors"
          >
            GitHub <ArrowUpRight size={12} />
          </a>
          <Link href="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-white/80 hover:text-white transition-colors pl-2 border-l border-white/15"
          >
            Top <ArrowUp size={12} />
          </a>
        </div>
      </div>
    </footer>
  );
}
