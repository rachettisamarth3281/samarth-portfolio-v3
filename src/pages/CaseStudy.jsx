import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects';

export default function CaseStudy() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-white">Project not found</h1>
        <Link to="/" className="mt-4 inline-flex items-center gap-2 text-sm text-emerald-400 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to All Work
      </Link>

      <header className="mt-6 border-b border-slate-800 pb-8">
        <div className="font-mono text-xs uppercase tracking-widest text-emerald-400">{project.category}</div>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">{project.title}</h1>
        <p className="mt-3 text-base leading-relaxed text-slate-300">{project.tagline}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
          >
            View Live Project <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:border-slate-500 transition-colors"
          >
            <Github className="h-3.5 w-3.5" /> GitHub Profile
          </a>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl border border-slate-800 bg-[#0f1623] p-5">
        {project.metrics.map((m) => (
          <div key={m.label}>
            <div className="font-mono text-[11px] uppercase text-slate-500">{m.label}</div>
            <div className="mt-1 text-sm font-bold text-white">{m.value}</div>
          </div>
        ))}
      </div>

      <div className="mt-10 space-y-8">
        <section>
          <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400">01 / The Problem</h2>
          <p className="mt-2 text-base leading-relaxed text-slate-300">{project.problem}</p>
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-widest text-cyan-400">02 / Growth &amp; UX Strategy</h2>
          <p className="mt-2 text-base leading-relaxed text-slate-300">{project.growthStrategy}</p>
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-widest text-purple-400">03 / Design &amp; Engineering</h2>
          <p className="mt-2 text-base leading-relaxed text-slate-300">{project.engineering}</p>
        </section>
      </div>
    </article>
  );
}
