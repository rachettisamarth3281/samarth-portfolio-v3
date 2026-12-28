import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import ScrambleText from '../components/ScrambleText';
import { projects } from '../data/projects';

const tickerItems = [
  'DESIGN ENGINEERING',
  'INTERACTIVE PROTOTYPES',
  'FIGMA SYSTEMS',
  'CSS GRID & MOTION',
  'ACCESSIBILITY (ARIA)',
  '2-SIDED STATE',
];

export default function Home() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('rachettisamarth3281@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main>
      {/* SWISS ASYMMETRICAL HERO */}
      <section className="grid border-b border-white/15 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="border-b border-white/15 p-6 sm:p-12 lg:col-span-8 lg:border-b-0 lg:border-r"
        >
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF3B30]">
            [00] <ScrambleText text="DESIGN ENGINEER · PRODUCT & FRONTEND" />
          </div>
          <h1 className="mt-6 text-5xl font-black uppercase leading-[0.95] tracking-tighter text-white sm:text-7xl">
            <ScrambleText text="AUTOMATE." /><br />
            <ScrambleText text="OPTIMIZE." /><br />
            <ScrambleText text="SCALE" /><span className="text-[#FF3B30]">.</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-zinc-400">
            Samarth Rachetti, Computer Engineering student &amp; Design Engineer building{' '}
            <span className="text-white">interactive prototypes</span> and{' '}
            <span className="text-white">accessible product systems</span> in Figma, CSS &amp; JavaScript.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
          className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-4 bg-zinc-950/60"
        >
          <div className="space-y-4 font-mono text-xs">
            <div className="border-b border-white/10 pb-3">
              <div className="text-zinc-500">LOCATION</div>
              <div className="mt-1 text-white">PUNE, INDIA (IST)</div>
            </div>
            <div className="border-b border-white/10 pb-3">
              <div className="text-zinc-500">STACK</div>
              <div className="mt-1 text-white">FIGMA / HTML / CSS / JS</div>
            </div>
            <div>
              <div className="text-zinc-500">STATUS</div>
              <div className="mt-1 flex items-center gap-2 text-emerald-400">
                <span className="h-2 w-2 bg-emerald-400 animate-pulse" />
                AVAILABLE FOR WORK
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-2.5">
            <motion.a
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              href="#work"
              className="flex w-full items-center justify-between border border-white bg-white px-4 py-3 font-mono text-xs font-bold uppercase tracking-widest text-black hover:bg-[#FF3B30] hover:border-[#FF3B30] hover:text-white transition-colors"
            >
              <span>Selected Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>
            <motion.button
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={copyEmail}
              className="flex w-full items-center justify-between border border-white/25 bg-black px-4 py-3 font-mono text-xs font-bold uppercase tracking-widest text-white hover:border-white transition-colors cursor-pointer"
            >
              <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* SWISS KINETIC TICKER */}
      <section className="overflow-hidden border-b border-white/15 bg-zinc-950 py-3">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
          {[...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-400">
              {item} <span className="ml-10 text-[#FF3B30]">■</span>
            </span>
          ))}
        </div>
      </section>

      {/* SWISS INDEXED PROJECT GRID */}
      <section id="work" className="border-b border-white/15">
        <div className="border-b border-white/15 px-6 py-4 sm:px-10 flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">[01] Selected Work</span>
          <span className="font-mono text-xs text-zinc-500">02 PROJECTS</span>
        </div>

        <div className="grid md:grid-cols-2">
          {projects.map((p, idx) => (
            <motion.div
              key={p.slug}
              whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.03)' }}
              transition={{ duration: 0.2 }}
              className={`group flex flex-col justify-between p-6 sm:p-10 border-white/15 ${
                idx % 2 === 0 ? 'md:border-r' : ''
              } ${idx < 2 ? 'border-b' : 'border-b md:border-b-0'}`}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-zinc-500">
                  <span className="text-[#FF3B30]">0{idx + 1} / {p.category}</span>
                  <span>{p.timeline}</span>
                </div>
                <h2 className="mt-4 text-2xl font-bold tracking-tight text-white group-hover:translate-x-1 group-hover:text-[#FF3B30] transition-all">
                  {p.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{p.tagline}</p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs uppercase tracking-wider">
                <Link
                  to={`/projects/${p.slug}`}
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#FF3B30] transition-colors"
                >
                  Case Study <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  Live URL →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION */}
      <section id="experience" className="grid md:grid-cols-2">
        <div className="border-b border-white/15 p-6 sm:p-10 md:border-b-0 md:border-r">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">[02] Experience</div>
          <h3 className="mt-4 text-xl font-bold text-white">UI/UX Design Intern — Byte Bandits</h3>
          <p className="mt-1 font-mono text-xs text-[#FF3B30]">JAN 2026 – APR 2026</p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            Designed responsive web &amp; mobile UI components in Figma, built interactive prototypes, and collaborated with developers on pixel-accurate handoff.
          </p>
        </div>

        <div className="p-6 sm:p-10">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">[03] Education</div>
          <h3 className="mt-4 text-xl font-bold text-white">BE, Computer Engineering</h3>
          <p className="mt-1 font-mono text-xs text-zinc-400">SPPU · 2024 – 2027</p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            Diploma in Computer Science — SES Polytechnic, Solapur (2021 – 2024).
          </p>
        </div>
      </section>
    </main>
  );
}
