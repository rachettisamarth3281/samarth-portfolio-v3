import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CaseStudy from './pages/CaseStudy';
import PulseUIDemo from './pages/PulseUIDemo';
import EstateLeadDemo from './pages/EstateLeadDemo';
import ZeptoDemo from './pages/ZeptoDemo';
import AiTriageDemo from './pages/AiTriageDemo';
import StressTesterDemo from './pages/StressTesterDemo';
import CommandDockDemo from './pages/CommandDockDemo';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-black text-white selection:bg-[#FF3B30] selection:text-white">
        {/* Swiss Top Hairline Bar */}
        <header className="sticky top-0 z-50 border-b border-white/15 bg-black/90 backdrop-blur-sm">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
            <a href="/" className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white">
              SAMARTH RACHETTI <span className="text-[#FF3B30]">■</span>
            </a>
            <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <a href="/#work" className="hover:text-white transition-colors">01.Work</a>
              <a href="/#experience" className="hover:text-white transition-colors">02.Exp</a>
              <a href="https://github.com/rachettisamarth3281" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
              <a href="/resume.pdf" target="_blank" rel="noreferrer" className="border border-white/25 px-2.5 py-1 text-white hover:bg-white hover:text-black transition-colors">
                CV.PDF
              </a>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-6xl border-x border-white/15">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<CaseStudy />} />
            <Route path="/demos/pulse-ui" element={<PulseUIDemo />} />
            <Route path="/demos/estatelead-v2" element={<EstateLeadDemo />} />
            <Route path="/demos/zepto-ux" element={<ZeptoDemo />} />
            <Route path="/demos/ai-triage" element={<AiTriageDemo />} />
            <Route path="/demos/stress-tester" element={<StressTesterDemo />} />
            <Route path="/demos/command-dock" element={<CommandDockDemo />} />
          </Routes>
        </div>

        <footer className="border-t border-white/15 py-6 text-center font-mono text-[11px] uppercase tracking-widest text-zinc-500">
          © {new Date().getFullYear()} Samarth Rachetti — Pune, India — Design Engineer
        </footer>
      </div>
    </BrowserRouter>
  );
}
