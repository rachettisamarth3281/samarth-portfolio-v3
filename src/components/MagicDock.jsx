import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon, Layers, Github, Linkedin, Mail, FileText, Check } from 'lucide-react';

export default function MagicDock() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('rachettisamarth3281@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-1.5 rounded-2xl border-2 border-black bg-[#FFDE59] px-3 py-2 shadow-[4px_4px_0px_0px_#000]">
        <Link
          to="/"
          title="Home"
          className="rounded-xl p-2 text-black hover:bg-black hover:text-white transition-colors"
        >
          <HomeIcon className="h-4 w-4" />
        </Link>
        <a
          href="/#projects"
          title="Work"
          className="rounded-xl p-2 text-black hover:bg-black hover:text-white transition-colors"
        >
          <Layers className="h-4 w-4" />
        </a>

        <div className="mx-1 h-5 w-0.5 bg-black/30" />

        <a
          href="https://github.com/rachettisamarth3281"
          target="_blank"
          rel="noreferrer"
          title="GitHub"
          className="rounded-xl p-2 text-black hover:bg-black hover:text-white transition-colors"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href="https://www.linkedin.com/in/samarth-rachetti"
          target="_blank"
          rel="noreferrer"
          title="LinkedIn"
          className="rounded-xl p-2 text-black hover:bg-black hover:text-white transition-colors"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <button
          onClick={copyEmail}
          title="Copy Email"
          className="rounded-xl p-2 text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-700" /> : <Mail className="h-4 w-4" />}
        </button>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          title="Resume"
          className="rounded-xl border-2 border-black bg-white px-2.5 py-1.5 text-xs font-extrabold text-black shadow-[2px_2px_0px_0px_#000] hover:bg-black hover:text-white transition-colors flex items-center gap-1"
        >
          <FileText className="h-3.5 w-3.5" />
          CV
        </a>
      </div>
    </div>
  );
}
