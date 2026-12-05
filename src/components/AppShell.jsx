import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Home as HomeIcon,
  Briefcase,
  Layers,
  Mail,
  ArrowUp,
  Github,
  Linkedin,
  FileText,
  Check,
  Copy,
} from 'lucide-react';

export default function AppShell({ children }) {
  const [time, setTime] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText('rachettisamarth3281@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#080808] text-zinc-100 relative">
      {/* Subtle vertical hairline background */}
      <div className="pointer-events-none fixed inset-0 mx-auto max-w-4xl border-x border-white/[0.04]" />

      {/* Top Telemetry Bar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#080808]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-zinc-900 font-mono text-xs font-bold text-white"
            >
              SR
            </Link>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/80 px-3 py-1 text-[11px] font-medium text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Available For Work
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
            <span className="hidden sm:inline">Local Time (IST)</span>
            <span className="rounded-md border border-white/10 bg-zinc-900/90 px-2.5 py-1 text-zinc-200">
              {time || '13:52:00'}
            </span>
          </div>
        </div>
      </header>

      {/* Fixed Left Icon Rail (Desktop) */}
      <aside className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 rounded-2xl border border-white/10 bg-zinc-950/80 p-2 backdrop-blur-md lg:flex">
        <Link to="/" title="Home" className="rounded-xl p-2.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors">
          <HomeIcon className="h-4 w-4" />
        </Link>
        <a href="/#work" title="Work" className="rounded-xl p-2.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors">
          <Layers className="h-4 w-4" />
        </a>
        <a href="/#experience" title="Experience" className="rounded-xl p-2.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors">
          <Briefcase className="h-4 w-4" />
        </a>
        <a href="/#contact" title="Contact" className="rounded-xl p-2.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors">
          <Mail className="h-4 w-4" />
        </a>
        <div className="my-1 border-t border-white/10" />
        <button
          onClick={scrollToTop}
          title="Scroll to top"
          className="rounded-xl p-2.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </aside>

      {/* Fixed Right Icon Rail (Desktop) */}
      <aside className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 rounded-2xl border border-white/10 bg-zinc-950/80 p-2 backdrop-blur-md lg:flex">
        <a
          href="https://github.com/rachettisamarth3281"
          target="_blank"
          rel="noreferrer"
          title="GitHub"
          className="rounded-xl p-2.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href="https://www.linkedin.com/in/samarth-rachetti"
          target="_blank"
          rel="noreferrer"
          title="LinkedIn"
          className="rounded-xl p-2.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <button
          onClick={copyEmail}
          title="Copy Email"
          className="rounded-xl p-2.5 text-zinc-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
        </button>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          title="Download Resume"
          className="rounded-xl bg-white p-2.5 text-black hover:bg-zinc-200 transition-colors"
        >
          <FileText className="h-4 w-4" />
        </a>
      </aside>

      {/* Main Centered Container */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6">{children}</div>

      {/* Minimal Footer */}
      <footer className="mt-12 border-t border-white/[0.08] py-8 text-center font-mono text-xs text-zinc-500">
        © {new Date().getFullYear()} Samarth Rachetti · Design Engineer &amp; Growth Designer
      </footer>
    </div>
  );
}
