import React from 'react';
import { Command, Mail, Sparkles } from 'lucide-react';

export default function Navbar({ onOpenCommandPalette, isComradeMode }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-4xl">
      <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-zinc-950/80 backdrop-blur-xl border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
        {/* Brand logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 text-xs font-mono font-bold tracking-wider text-zinc-100 hover:text-white transition-colors group"
        >
          <div className="w-5 h-5 rounded-md bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 p-[1px] shadow-[0_0_12px_rgba(99,102,241,0.35)] transition-transform group-hover:scale-110">
            <div className="w-full h-full bg-zinc-950 rounded-[5px] flex items-center justify-center text-[9px] font-bold text-white">
              {isComradeMode ? '☭' : 'M'}
            </div>
          </div>
          <span className="tracking-widest">{isComradeMode ? 'КОМРАД #612' : 'METHMIKA'}</span>
        </button>

        {/* Center links */}
        <div className="hidden md:flex items-center gap-6 text-xs font-mono text-zinc-400">
          <button onClick={() => scrollTo('stack-section')} className="hover:text-zinc-100 transition-colors">
            Stack
          </button>
          <button onClick={() => scrollTo('projects-section')} className="hover:text-zinc-100 transition-colors">
            Projects
          </button>
          <button onClick={() => scrollTo('services-section')} className="hover:text-zinc-100 transition-colors">
            Services
          </button>
          <button onClick={() => scrollTo('contact-section')} className="hover:text-zinc-100 transition-colors">
            Contact
          </button>
        </div>

        {/* Right action & Command Palette Trigger */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-zinc-900/90 border border-white/[0.08] hover:border-white/[0.2] text-zinc-400 hover:text-white transition-all text-xs font-mono"
            title="Open Command Palette (Ctrl+K)"
          >
            <Command size={12} />
            <span className="hidden sm:inline text-[10px]">Ctrl+K</span>
          </button>

          <button
            onClick={() => scrollTo('contact-section')}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all ${
              isComradeMode
                ? 'bg-red-700 hover:bg-red-600 text-white'
                : 'bg-zinc-100 hover:bg-white text-zinc-950'
            }`}
          >
            <Mail size={12} />
            <span>Get in Touch</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
