import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, Plus, Minus, Zap } from 'lucide-react';

export default function ZeptoDemo() {
  const [cartTotal, setCartTotal] = useState(149);
  const [mode, setMode] = useState('after');
  const threshold = 199;
  const remaining = Math.max(0, threshold - cartTotal);
  const progress = Math.min(100, Math.round((cartTotal / threshold) * 100));

  return (
    <main className="p-6 sm:p-10 space-y-10">
      <div className="border-b border-white/15 pb-6">
        <Link to="/" className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
        </Link>
        <h1 className="mt-3 text-3xl font-black uppercase tracking-tight text-white">
          Zepto <span className="text-[#FF3B30]">Micro-UX</span> Lab
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Interactive simulation of Zepto’s loss-aversion cart bar &amp; zero-friction checkout triggers.
        </p>
      </div>

      {/* 1. Interactive Loss-Aversion Cart Bar */}
      <section className="border border-white/15 bg-zinc-950 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF3B30]">
            01 / Loss-Aversion Progress Bar
          </span>
          <span className="font-mono text-xs text-zinc-400">TARGET: ₹{threshold}</span>
        </div>

        <div className="border border-white/15 bg-black p-5 space-y-4">
          <div className="flex items-center justify-between text-sm font-bold text-white">
            <span className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-emerald-400" />
              Cart Total: ₹{cartTotal}
            </span>
            <span className="font-mono text-xs text-emerald-400">
              {remaining === 0 ? 'FREE DELIVERY UNLOCKED!' : `Add ₹${remaining} for FREE delivery`}
            </span>
          </div>

          <div className="h-3 w-full overflow-hidden bg-zinc-900 border border-white/10">
            <motion.div
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className={`h-full ${remaining === 0 ? 'bg-emerald-400' : 'bg-[#FF3B30]'}`}
            />
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => setCartTotal((c) => c + 35)}
              className="inline-flex items-center gap-1.5 border border-white bg-white px-4 py-2 font-mono text-xs font-bold uppercase text-black hover:bg-emerald-400 hover:border-emerald-400 transition-colors cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Add ₹35 Item
            </button>
            <button
              onClick={() => setCartTotal((c) => Math.max(0, c - 35))}
              className="inline-flex items-center gap-1.5 border border-white/25 bg-black px-4 py-2 font-mono text-xs font-bold uppercase text-white hover:border-white transition-colors cursor-pointer"
            >
              <Minus className="h-3.5 w-3.5" /> Remove ₹35
            </button>
          </div>
        </div>
      </section>

      {/* 2. Before vs After UX Comparison */}
      <section className="border border-white/15 bg-zinc-950 p-6 space-y-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
            02 / Before vs. After UX
          </span>
          <div className="flex border border-white/15 bg-black p-0.5 font-mono text-xs">
            <button
              onClick={() => setMode('before')}
              className={`px-3 py-1 cursor-pointer ${mode === 'before' ? 'bg-white text-black font-bold' : 'text-zinc-400'}`}
            >
              Generic App
            </button>
            <button
              onClick={() => setMode('after')}
              className={`px-3 py-1 cursor-pointer ${mode === 'after' ? 'bg-[#FF3B30] text-white font-bold' : 'text-zinc-400'}`}
            >
              Zepto Micro-UX
            </button>
          </div>
        </div>

        <div className="border border-white/15 bg-black p-5">
          {mode === 'before' ? (
            <div className="space-y-2 text-sm text-zinc-400">
              <div className="font-mono text-xs uppercase text-zinc-500">STANDARD CHECKOUT</div>
              <p>• Flat text: &ldquo;Delivery fee ₹30 applies below ₹199.&rdquo;</p>
              <p>• User has to search for every repeat item manually.</p>
              <p>• Result: Higher cart abandonment &amp; lower Average Order Value (AOV).</p>
            </div>
          ) : (
            <div className="space-y-2 text-sm text-zinc-200">
              <div className="flex items-center gap-1.5 font-mono text-xs uppercase text-emerald-400">
                <Zap className="h-3.5 w-3.5" /> ZEPTO GROWTH PATTERN
              </div>
              <p>• Visual progress bar triggers loss aversion—users add an extra item to &ldquo;beat&rdquo; the fee.</p>
              <p>• 1-Tap Reordering sits at the top of the home feed (zero search friction).</p>
              <p>• Result: Higher AOV + faster repeat habit loop.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
