import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, Mail, Cpu, Database, CheckCircle2 } from 'lucide-react';

const SAMPLES = [
  {
    label: 'High-Intent Enterprise Lead',
    text: 'Hi team, we have 45 sales reps and need an automated CRM + WhatsApp follow-up setup by next Monday. Budget is ₹80k/mo. Can we jump on a call today?',
  },
  {
    label: 'Billing / Support Ticket',
    text: 'Hello, my invoice #4021 was charged twice on my HDFC card yesterday. Please refund the duplicate amount ASAP.',
  },
  {
    label: 'Spam / Cold Pitch',
    text: 'Dear Sir, we offer 10,000 backlinks for $50! Reply YES to boost your Google ranking today!',
  },
];

function classifyEmail(text) {
  const lower = text.toLowerCase();
  if (lower.includes('budget') || lower.includes('sales') || lower.includes('call') || lower.includes('setup')) {
    return {
      intent: 'SALES_LEAD',
      priority: 'HIGH',
      sentiment: 'POSITIVE',
      routeTo: '#sales-alerts (Slack) + Notion CRM',
      sla: '< 60 seconds',
    };
  }
  if (lower.includes('invoice') || lower.includes('charged') || lower.includes('refund')) {
    return {
      intent: 'BILLING_SUPPORT',
      priority: 'URGENT',
      sentiment: 'FRUSTRATED',
      routeTo: '#billing-ops (Zendesk Ticket)',
      sla: '< 15 minutes',
    };
  }
  return {
    intent: 'SPAM_OR_PROMO',
    priority: 'LOW',
    sentiment: 'NEUTRAL',
    routeTo: 'Archive / Auto-Skip',
    sla: 'N/A',
  };
}

export default function AiTriageDemo() {
  const [emailText, setEmailText] = useState(SAMPLES[0].text);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState(null);

  const runWorkflow = () => {
    setResult(null);
    setStep(1);
    setTimeout(() => setStep(2), 450);
    setTimeout(() => {
      setStep(3);
      setResult(classifyEmail(emailText));
    }, 950);
  };

  return (
    <main className="p-6 sm:p-10 space-y-8">
      <div className="border-b border-white/15 pb-6">
        <Link to="/" className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
        </Link>
        <h1 className="mt-3 text-3xl font-black uppercase tracking-tight text-white">
          AI Email <span className="text-[#FF3B30]">Triage</span> Pipeline
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Interactive simulation of a Make.com / n8n workflow: Inbound Email → LLM JSON Classifier → Automated CRM Routing.
        </p>
      </div>

      {/* Visual Node Pipeline */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { id: 1, icon: Mail, title: '1. Gmail Trigger', sub: 'New Email' },
          { id: 2, icon: Cpu, title: '2. LLM Classifier', sub: 'Extract JSON' },
          { id: 3, icon: Database, title: '3. CRM / Slack', sub: 'Auto-Route' },
        ].map((node) => {
          const active = step >= node.id;
          return (
            <div
              key={node.id}
              className={`border p-4 transition-colors ${
                active ? 'border-emerald-400 bg-emerald-500/10' : 'border-white/15 bg-zinc-950'
              }`}
            >
              <node.icon className={`h-4 w-4 ${active ? 'text-emerald-400' : 'text-zinc-500'}`} />
              <div className="mt-2 font-mono text-xs font-bold text-white">{node.title}</div>
              <div className="font-mono text-[10px] text-zinc-400">{node.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Input & Output */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="border border-white/15 bg-zinc-950 p-5 space-y-4">
          <div className="font-mono text-xs uppercase tracking-widest text-zinc-400">Inbound Email Payload</div>
          <div className="flex flex-wrap gap-1.5">
            {SAMPLES.map((s) => (
              <button
                key={s.label}
                onClick={() => setEmailText(s.text)}
                className="border border-white/15 bg-black px-2.5 py-1 font-mono text-[10px] text-zinc-300 hover:border-white cursor-pointer"
              >
                {s.label}
              </button>
            ))}
          </div>
          <textarea
            rows={5}
            value={emailText}
            onChange={(e) => setEmailText(e.target.value)}
            className="w-full border border-white/15 bg-black p-3 font-mono text-xs text-zinc-200 focus:border-white focus:outline-none"
          />
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={runWorkflow}
            className="inline-flex w-full items-center justify-center gap-2 bg-white px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-black hover:bg-[#FF3B30] hover:text-white transition-colors cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" /> Run AI Triage
          </motion.button>
        </div>

        <div className="border border-white/15 bg-zinc-950 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">Structured JSON Output</span>
            {result && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" /> Routed
              </span>
            )}
          </div>
          <pre className="min-h-[190px] overflow-x-auto border border-white/15 bg-black p-4 font-mono text-xs text-emerald-300">
            {result
              ? JSON.stringify(result, null, 2)
              : '// Click "Run AI Triage" to execute the pipeline...'}
          </pre>
        </div>
      </div>
    </main>
  );
}
