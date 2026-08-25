import React from 'react';
import { ExternalLink, Github, Layers } from 'lucide-react';
import { FEATURED_PROJECTS } from '../config/constants';

export default function FeaturedProjects({ isComradeMode }) {
  return (
    <div id="projects-section">
      {/* Minimal Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <Layers className="text-zinc-400" size={16} />
          <h3 className="text-base font-bold text-zinc-100">
            {isComradeMode ? 'State Platforms' : 'Projects'}
          </h3>
        </div>
        <span className="text-[11px] font-mono text-zinc-400">
          {FEATURED_PROJECTS.length} Works
        </span>
      </div>

      {/* Grid of Featured Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {FEATURED_PROJECTS.map((proj, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between p-4 rounded-xl bg-zinc-900/40 border border-white/[0.06] hover:border-white/[0.18] hover:bg-zinc-800/40 transition-all duration-200 group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[10px] font-mono text-zinc-400">
                  {proj.category}
                </span>
                <span className="text-[9px] font-mono text-zinc-400 px-2 py-0.5 rounded-full bg-zinc-900 border border-white/[0.05]">
                  {proj.stats}
                </span>
              </div>

              <h4 className="text-sm font-bold text-zinc-100 group-hover:text-white mb-1.5 transition-colors">
                {proj.title}
              </h4>

              <p className="text-xs text-zinc-400 leading-relaxed mb-3">
                {proj.desc}
              </p>
            </div>

            <div>
              {/* Minimal Tech Tags */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {proj.tags.map((tag, tagIdx) => (
                  <span
                    key={tagIdx}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-950/60 border border-white/[0.05] text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Links */}
              <div className="pt-2.5 border-t border-white/[0.05] flex items-center justify-between">
                <a
                  href={proj.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono text-zinc-300 hover:text-white transition-colors"
                >
                  <span>Visit</span>
                  <ExternalLink size={11} />
                </a>

                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-zinc-200 transition-colors p-1"
                    aria-label="GitHub Repository"
                  >
                    <Github size={13} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
