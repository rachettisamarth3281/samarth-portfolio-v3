import React, { useState } from 'react';
import { Sparkles, Code2, TrendingUp } from 'lucide-react';

export default function HeroInteractiveCard() {
  const [mode, setMode] = useState('growth');

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0f1623] p-5 shadow-2xl">
      <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-xs text-slate-400">live_craft_preview.tsx</span>
        </div>
        <div className="flex rounded-lg border border-slate-800 bg-slate-950 p-0.5 text-xs">
          <button
            onClick={() => setMode('growth')}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
              mode === 'growth' ? 'bg-emerald-500/20 text-emerald-300' : 'text-slate-400 hover:text-white'
            }`}
          >
            <TrendingUp className="h-3 w-3" />
            Growth UX
          </button>
          <button
            onClick={() => setMode('code')}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
              mode === 'code' ? 'bg-blue-500/20 text-blue-300' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Code2 className="h-3 w-3" />
            Code
          </button>
        </div>
      </div>

      {mode === 'growth' ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
            <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-400">
              <Sparkles className="h-3 w-3" /> Conversion Principle
            </div>
            <p className="text-sm font-semibold text-white">
              Replace generic "Learn More" buttons with outcome-driven CTAs.
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Example from EstateLead: &lt;60s response promise + 1-tap WhatsApp audit booking.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
              <div className="font-mono text-[11px] text-slate-400">DESIGN</div>
              <div className="mt-1 text-sm font-semibold text-white">Figma Systems</div>
              <div className="text-xs text-slate-400">Tokens, Flows, Prototypes</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
              <div className="font-mono text-[11px] text-slate-400">ENGINEERING</div>
              <div className="mt-1 text-sm font-semibold text-white">React + Tailwind</div>
              <div className="text-xs text-slate-400">Shipped to Netlify</div>
            </div>
          </div>
        </div>
      ) : (
        <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-300">
{`// Design Engineer Workflow
const shipProduct = async (idea) => {
  const tokens = await figma.extract(idea);
  const ui = buildReactTailwind(tokens);
  return optimizeConversion(ui, {
    mobileFirst: true,
    zeroBloat: true,
  });
};`}
        </pre>
      )}
    </div>
  );
}
