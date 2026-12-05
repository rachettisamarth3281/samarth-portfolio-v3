import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calculator, Clock, MessageSquare, CheckCircle2 } from 'lucide-react';

const initialLeads = [
  { id: 1, name: 'Aarav Mehta', budget: '₹1.8 Cr', source: 'Meta Ad', waitSec: 18, status: 'Pending' },
  { id: 2, name: 'Priya Nair', budget: '₹95 L', source: '99acres', waitSec: 42, status: 'Pending' },
  { id: 3, name: 'Rohan Kulkarni', budget: '₹2.4 Cr', source: 'Website', waitSec: 12, status: 'Responded' },
];

export default function EstateLeadDemo() {
  const [monthlyLeads, setMonthlyLeads] = useState(120);
  const [dealValue, setDealValue] = useState(150000);
  const [leads, setLeads] = useState(initialLeads);

  // Growth math: slow response (>5 mins) loses ~35% of qualified leads
  const lostDealsPerMonth = Math.round(monthlyLeads * 0.08 * 0.35);
  const monthlyLoss = lostDealsPerMonth * dealValue;

  const markResponded = (id) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status: 'Responded' } : l)));
  };

  return (
    <main className="p-6 sm:p-10 space-y-10">
      <div className="border-b border-white/15 pb-6">
        <Link to="/" className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
        </Link>
        <h1 className="mt-3 text-3xl font-black uppercase tracking-tight text-white">
          EstateLead <span className="text-[#FF3B30]">v2</span>
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Speed-to-Lead SaaS Dashboard &amp; Interactive Lost-Revenue ROI Calculator.
        </p>
      </div>

      {/* 1. Interactive Growth ROI Calculator */}
      <section className="border border-white/15 bg-zinc-950 p-6 space-y-6">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF3B30]">
          <Calculator className="h-4 w-4" /> 01 / Growth ROI Calculator
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-5">
            <div>
              <div className="flex justify-between font-mono text-xs text-zinc-300">
                <span>Monthly Inbound Leads</span>
                <span className="text-white font-bold">{monthlyLeads}</span>
              </div>
              <input
                type="range"
                min="20"
                max="500"
                step="10"
                value={monthlyLeads}
                onChange={(e) => setMonthlyLeads(Number(e.target.value))}
                className="mt-2 w-full accent-[#FF3B30]"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono text-xs text-zinc-300">
                <span>Avg. Commission / Deal (₹)</span>
                <span className="text-white font-bold">₹{dealValue.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="50000"
                max="500000"
                step="25000"
                value={dealValue}
                onChange={(e) => setDealValue(Number(e.target.value))}
                className="mt-2 w-full accent-[#FF3B30]"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center border border-white/15 bg-black p-6">
            <div className="font-mono text-xs uppercase text-zinc-500">Estimated Monthly Revenue Lost to Slow Response</div>
            <div className="mt-2 text-3xl font-black text-[#FF3B30] sm:text-4xl">
              ₹{monthlyLoss.toLocaleString('en-IN')}
            </div>
            <p className="mt-2 font-mono text-xs text-zinc-400">
              ~{lostDealsPerMonth} qualified deals/mo lost when response exceeds 5 minutes.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Live Speed-to-Lead SaaS Queue */}
      <section className="border border-white/15 bg-zinc-950 p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-400">
            <Clock className="h-4 w-4" /> 02 / Live &lt;60s Lead Queue
          </div>
          <span className="font-mono text-xs text-zinc-500">CLICK TO TRIGGER WHATSAPP</span>
        </div>

        <div className="divide-y divide-white/10 border border-white/10 bg-black">
          {leads.map((lead) => (
            <div key={lead.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div>
                <div className="text-sm font-bold text-white">{lead.name}</div>
                <div className="font-mono text-xs text-zinc-400">
                  {lead.budget} · {lead.source} · Waiting {lead.waitSec}s
                </div>
              </div>

              {lead.status === 'Responded' ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" /> Responded (&lt;60s)
                </span>
              ) : (
                <button
                  onClick={() => markResponded(lead.id)}
                  className="inline-flex items-center gap-1.5 border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-bold text-emerald-300 hover:bg-emerald-500 hover:text-black transition-colors cursor-pointer"
                >
                  <MessageSquare className="h-3.5 w-3.5" /> Send WhatsApp
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
