import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Command, Check, Copy, Search, Sparkles } from 'lucide-react';

const ACCENTS = [
  { name: 'Swiss Red', hex: '#FF3B30' },
  { name: 'Emerald', hex: '#10B981' },
  { name: 'Electric Blue', hex: '#3B82F6' },
];

export default function PulseUIDemo() {
  const [accent, setAccent] = useState(ACCENTS[0]);
  const [toggleOn, setToggleOn] = useState(true);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
      if (e.key === 'Escape') setCmdOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const snippet = `<button style={{ backgroundColor: '${accent.hex}' }} className="px-4 py-2 font-mono text-xs font-bold uppercase text-white">
  Deploy System
</button>`;

  const copySnippet = () => {
    navigator.clipboard.writeText(snippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const commands = [
    { label: 'Switch Accent to Swiss Red', action: () => setAccent(ACCENTS[0]) },
    { label: 'Switch Accent to Emerald', action: () => setAccent(ACCENTS[1]) },
    { label: 'Switch Accent to Electric Blue', action: () => setAccent(ACCENTS[2]) },
    { label: 'Toggle Motion State', action: () => setToggleOn((p) => !p) },
  ].filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <main className="p-6 sm:p-10 space-y-10">
      <div className="flex items-center justify-between border-b border-white/15 pb-6">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
          </Link>
          <h1 className="mt-3 text-3xl font-black uppercase tracking-tight text-white">
            PulseUI <span style={{ color: accent.hex }}>System</span>
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Interactive Design System &amp; Token Playground built in React + Tailwind + Framer Motion.
          </p>
        </div>

        <button
          onClick={() => setCmdOpen(true)}
          className="inline-flex items-center gap-2 border border-white/25 bg-zinc-950 px-3.5 py-2 font-mono text-xs text-white hover:border-white cursor-pointer"
        >
          <Command className="h-3.5 w-3.5" />
          <span>Cmd + K</span>
        </button>
      </div>

      {/* Token Switcher & Interactive Playground */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="border border-white/15 bg-zinc-950 p-6 space-y-6">
          <div className="font-mono text-xs uppercase tracking-widest text-zinc-500">01 / Live Token Switcher</div>
          <div className="flex flex-wrap gap-2">
            {ACCENTS.map((a) => (
              <button
                key={a.name}
                onClick={() => setAccent(a)}
                className={`flex items-center gap-2 border px-3 py-2 font-mono text-xs cursor-pointer transition-colors ${
                  accent.name === a.name ? 'border-white bg-white text-black font-bold' : 'border-white/15 text-zinc-300 hover:border-white/40'
                }`}
              >
                <span className="h-2.5 w-2.5" style={{ backgroundColor: a.hex }} />
                {a.name}
              </button>
            ))}
          </div>

          <div className="border-t border-white/10 pt-5 flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-white">Spring Motion Toggle</div>
              <div className="font-mono text-xs text-zinc-500">State: {toggleOn ? 'ACTIVE' : 'PAUSED'}</div>
            </div>
            <button
              onClick={() => setToggleOn(!toggleOn)}
              className="relative h-7 w-14 border border-white/25 bg-black p-1 cursor-pointer"
            >
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="h-full w-6"
                style={{
                  backgroundColor: toggleOn ? accent.hex : '#52525b',
                  marginLeft: toggleOn ? 'auto' : '0',
                }}
              />
            </button>
          </div>
        </div>

        <div className="border border-white/15 bg-zinc-950 p-6 flex flex-col justify-between space-y-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-zinc-500">02 / Live Component Output</div>
            <div className="mt-6 flex items-center justify-center border border-dashed border-white/15 bg-black py-10">
              <motion.button
                whileHover={toggleOn ? { scale: 1.04 } : {}}
                whileTap={toggleOn ? { scale: 0.96 } : {}}
                style={{ backgroundColor: accent.hex }}
                className="inline-flex items-center gap-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-white cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Deploy System
              </motion.button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500">
              <span>REACT + TAILWIND SNIPPET</span>
              <button onClick={copySnippet} className="inline-flex items-center gap-1 text-white hover:underline cursor-pointer">
                {copiedCode ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                {copiedCode ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="overflow-x-auto border border-white/10 bg-black p-3 font-mono text-[11px] text-zinc-300">
              {snippet}
            </pre>
          </div>
        </div>
      </div>

      {/* Cmd+K Modal */}
      <AnimatePresence>
        {cmdOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCmdOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 pt-24 px-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg border border-white/25 bg-zinc-950 shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-white/15 px-4 py-3">
                <Search className="h-4 w-4 text-zinc-400" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a command..."
                  className="w-full bg-transparent font-mono text-xs text-white focus:outline-none"
                />
                <span className="font-mono text-[10px] text-zinc-500">ESC</span>
              </div>
              <div className="p-2">
                {commands.map((c) => (
                  <button
                    key={c.label}
                    onClick={() => {
                      c.action();
                      setCmdOpen(false);
                    }}
                    className="flex w-full items-center justify-between px-3 py-2.5 text-left font-mono text-xs text-zinc-300 hover:bg-white hover:text-black cursor-pointer"
                  >
                    <span>{c.label}</span>
                    <span>↵</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
