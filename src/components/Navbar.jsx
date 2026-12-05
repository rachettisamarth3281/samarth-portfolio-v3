import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Github, FileText } from 'lucide-react';

export default function Navbar() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('rachettisamarth3281@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#090d16]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-500/15 font-mono text-xs font-bold text-emerald-400 border border-emerald-500/30">
            SR
          </span>
          <span>Samarth Rachetti</span>
        </Link>

        <nav className="hidden items-center gap-6 text-xs font-medium text-slate-400 md:flex">
          <a href="/#work" className="hover:text-white transition-colors">Work</a>
          <a href="/#experience" className="hover:text-white transition-colors">Experience</a>
          <a href="/#skills" className="hover:text-white transition-colors">Stack</a>
          <a href="/#contact" className="hover:text-white transition-colors">Contact</a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="https://github.com/rachettisamarth3281"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-white transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <button
            onClick={copyEmail}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-white transition-colors cursor-pointer"
            title="Copy rachettisamarth3281@gmail.com"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copied!' : 'Email'}</span>
          </button>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
        </div>
      </div>
    </header>
  );
}
