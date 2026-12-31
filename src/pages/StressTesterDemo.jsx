import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Wifi,
  Users,
  ShieldAlert,
  RotateCcw,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const SCENARIOS = [
  { id: 'happy', label: 'Happy Path', tag: '200 OK' },
  { id: 'overflow', label: '80-Char Overflow', tag: 'EDGE' },
  { id: 'slow', label: 'Slow 3G', tag: 'CLS=0' },
  { id: 'empty', label: 'Empty State', tag: 'ZERO' },
  { id: 'error', label: '500 Error', tag: 'RETRY' },
];

const HAPPY_MEMBERS = [
  {
    id: '1',
    name: 'Aarav Mehta',
    email: 'aarav@acme.dev',
    role: 'Admin',
    status: 'Active',
    seats: 1,
  },
  {
    id: '2',
    name: 'Priya Nair',
    email: 'priya@acme.dev',
    role: 'Design Engineer',
    status: 'Active',
    seats: 1,
  },
  {
    id: '3',
    name: 'Rohan Kulkarni',
    email: 'rohan@acme.dev',
    role: 'Frontend',
    status: 'Pending',
    seats: 1,
  },
];

const OVERFLOW_MEMBERS = [
  {
    id: '1',
    name: 'Alexandrina-Maximilian-Von-Schwarzenberg-III-Engineering-Lead',
    email: 'alexandrina.maximilian.schwarzenberg@enterprise-global-subsidiary-corp.co.uk',
    role: 'Principal Design Systems Architect',
    status: 'Active',
    seats: 12,
  },
  {
    id: '2',
    name: 'Thiruvananthapuram-Subramaniyam-Venkateshwaran-Narasimha',
    email: 'subramaniyam.venkateshwaran.narasimha@very-long-domain-name-example.io',
    role: 'Staff Frontend & Motion Engineer',
    status: 'Active',
    seats: 8,
  },
  {
    id: '3',
    name: 'Supercalifragilisticexpialidocious-User-Without-Spaces-Anywhere',
    email: 'no.spaces.extremely.long.email.address.testing.truncation@acme.dev',
    role: 'Contractor',
    status: 'Pending',
    seats: 4,
  },
];

export default function StressTesterDemo() {
  const [scenario, setScenario] = useState('happy');
  const [loading, setLoading] = useState(false);
  const [showSpec, setShowSpec] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [seatCount, setSeatCount] = useState(12);
  const [optimisticMsg, setOptimisticMsg] = useState('');

  useEffect(() => {
    if (scenario === 'slow') {
      setLoading(true);
      const t = setTimeout(() => setLoading(false), 1400);
      return () => clearTimeout(t);
    }
    setLoading(false);
  }, [scenario]);

  const members =
    scenario === 'overflow'
      ? OVERFLOW_MEMBERS
      : scenario === 'empty'
        ? []
        : HAPPY_MEMBERS;

  const handleRetry = () => {
    setRetrying(true);
    setTimeout(() => {
      setRetrying(false);
      setScenario('happy');
    }, 650);
  };

  const handleAddSeat = () => {
    setSeatCount((s) => s + 1);
    setOptimisticMsg('Seat added optimistically (+₹1,200/mo)');
    setTimeout(() => setOptimisticMsg(''), 2200);
  };

  return (
    <div className="min-h-[85vh] px-4 py-8 sm:px-8">
      {/* Top Nav */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 border border-white/20 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-300 hover:bg-white hover:text-black transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Portfolio
          </Link>
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF3B30]">
            01 / Worst-Case Stress Tester
          </span>
        </div>

        <button
          onClick={() => setShowSpec((v) => !v)}
          className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
            showSpec
              ? 'border-[#FF3B30] bg-[#FF3B30] text-white'
              : 'border-white/25 text-zinc-300 hover:border-white'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {showSpec ? 'Hide Engineering Spec' : 'View 3 UX/Perf Fixes'}
        </button>
      </div>

      {/* 1-Click Stress Test Bar */}
      <div className="mb-6 border border-white/15 bg-zinc-950 p-3 sm:p-4">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
            1-Click Stress Test Bar
          </span>
          <span className="font-mono text-[11px] text-zinc-500">
            CLS = 0.000 · min-w-0 containment
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {SCENARIOS.map((s) => {
            const active = scenario === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setScenario(s.id)}
                className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-xs transition-all ${
                  active
                    ? 'border-white bg-white text-black font-semibold'
                    : 'border-white/15 bg-black text-zinc-300 hover:border-white/40'
                }`}
              >
                <span>{s.label}</span>
                <span
                  className={`text-[10px] px-1 py-0.5 ${
                    active ? 'bg-black text-white' : 'bg-white/10 text-zinc-400'
                  }`}
                >
                  {s.tag}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Engineering Spec Drawer */}
      <AnimatePresence>
        {showSpec && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 overflow-hidden border border-[#FF3B30]/40 bg-[#FF3B30]/5"
          >
            <div className="grid gap-4 p-4 sm:grid-cols-3 font-mono text-xs">
              <div>
                <div className="text-[#FF3B30] font-bold mb-1">01. CLS = 0 Skeleton Parity</div>
                <p className="text-zinc-300 leading-relaxed">
                  Slow 3G skeletons match exact final row height (64px) so content never jumps when data resolves.
                </p>
              </div>
              <div>
                <div className="text-[#FF3B30] font-bold mb-1">02. min-w-0 Overflow Containment</div>
                <p className="text-zinc-300 leading-relaxed">
                  80-char unbroken strings truncate cleanly inside CSS Grid/Flex without pushing action badges off-screen.
                </p>
              </div>
              <div>
                <div className="text-[#FF3B30] font-bold mb-1">03. Optimistic + Error Recovery</div>
                <p className="text-zinc-300 leading-relaxed">
                  500 errors surface inline with 1-click Retry and preserve user context instead of blanking the page.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main SaaS Billing & Seat Card */}
      <div className="border border-white/15 bg-black">
        {/* Card Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 p-5">
          <div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#FF3B30]" />
              <h1 className="font-mono text-sm font-bold uppercase tracking-wider">
                Team Seats & Billing
              </h1>
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              Pro Workspace ·{' '}
              <span className="font-mono tabular-nums text-white">{seatCount}</span>{' '}
              active seats ·{' '}
              <span className="font-mono tabular-nums text-zinc-300">
                ₹{(seatCount * 1200).toLocaleString('en-IN')}/mo
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            {optimisticMsg && (
              <span className="font-mono text-[11px] text-emerald-400">
                {optimisticMsg}
              </span>
            )}
            <button
              onClick={handleAddSeat}
              disabled={scenario === 'error' || loading}
              className="border border-white bg-white px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-black hover:bg-zinc-200 disabled:opacity-40 transition-colors"
            >
              + Add Seat
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5">
          {scenario === 'error' ? (
            <div className="flex flex-col items-start justify-between gap-4 border border-[#FF3B30]/50 bg-[#FF3B30]/10 p-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <ShieldAlert className="h-5 w-5 shrink-0 text-[#FF3B30] mt-0.5" />
                <div>
                  <div className="font-mono text-xs font-bold uppercase text-white">
                    500 Internal Server Error — Failed to load workspace seats
                  </div>
                  <p className="mt-1 text-xs text-zinc-300">
                    Upstream billing service timed out after 3000ms. Your existing seats are safe.
                  </p>
                </div>
              </div>
              <button
                onClick={handleRetry}
                disabled={retrying}
                className="inline-flex shrink-0 items-center gap-2 border border-white bg-white px-3.5 py-1.5 font-mono text-xs font-semibold uppercase text-black hover:bg-zinc-200"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${retrying ? 'animate-spin' : ''}`} />
                {retrying ? 'Retrying...' : 'Retry'}
              </button>
            </div>
          ) : loading ? (
            <div className="space-y-3" aria-busy="true" aria-label="Loading team members">
              <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400 mb-2">
                <Wifi className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
                Simulating Slow 3G (exact 64px row skeleton parity)...
              </div>
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex h-16 items-center justify-between border border-white/10 bg-zinc-950 px-4"
                >
                  <div className="space-y-2 w-2/3">
                    <div className="h-3 w-40 bg-zinc-800 animate-pulse" />
                    <div className="h-2.5 w-56 bg-zinc-900 animate-pulse" />
                  </div>
                  <div className="h-5 w-16 bg-zinc-800 animate-pulse" />
                </div>
              ))}
            </div>
          ) : members.length === 0 ? (
            <div className="flex flex-col items-center justify-center border border-dashed border-white/20 py-12 text-center">
              <AlertTriangle className="h-6 w-6 text-zinc-500 mb-2" />
              <div className="font-mono text-xs font-bold uppercase text-white">
                No team members yet
              </div>
              <p className="mt-1 max-w-sm text-xs text-zinc-400">
                Invite your first teammate or restore sample workspace data to preview seat billing.
              </p>
              <button
                onClick={() => setScenario('happy')}
                className="mt-4 inline-flex items-center gap-1.5 border border-white/25 px-3 py-1.5 font-mono text-xs text-white hover:bg-white hover:text-black transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Restore Sample Data
              </button>
            </div>
          ) : (
            <div className="divide-y divide-white/10 border border-white/10">
              {members.map((m) => (
                <div
                  key={m.id}
                  className="flex h-16 items-center justify-between gap-4 px-4 bg-zinc-950/60"
                >
                  <div className="min-w-0 flex-1">
                    <div
                      className="truncate text-sm font-medium text-white"
                      title={m.name}
                    >
                      {m.name}
                    </div>
                    <div
                      className="truncate font-mono text-xs text-zinc-400"
                      title={m.email}
                    >
                      {m.email}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden sm:inline-block max-w-[160px] truncate font-mono text-[11px] text-zinc-400">
                      {m.role}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[10px] uppercase ${
                        m.status === 'Active'
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                          : 'border-amber-500/40 bg-amber-500/10 text-amber-400'
                      }`}
                    >
                      {m.status === 'Active' && <CheckCircle2 className="h-3 w-3" />}
                      {m.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
