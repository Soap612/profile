import React from 'react';
import { Star, GitFork, ArrowUpRight } from 'lucide-react';

const RepoCard = ({ repo, isComradeMode }) => {
    return (
        <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-between p-5 rounded-xl bg-zinc-900/40 border border-white/[0.06] hover:border-white/[0.18] hover:bg-zinc-800/50 transition-all duration-200 group"
        >
            <div>
                <div className="flex items-center justify-between mb-2">
                    <h4 className={`font-mono text-sm font-semibold text-zinc-100 truncate ${isComradeMode ? 'group-hover:text-yellow-400' : 'group-hover:text-indigo-300'} transition-colors`}>
                        {repo.name}
                    </h4>
                    <div className="p-1 rounded-md text-zinc-500 group-hover:text-white group-hover:bg-white/[0.08] transition-all">
                        <ArrowUpRight size={14} />
                    </div>
                </div>

                <p className="text-xs text-zinc-400 line-clamp-2 mb-4 leading-relaxed font-normal">
                    {repo.description || "No public description available."}
                </p>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-zinc-500 pt-3 border-t border-white/[0.04]">
                <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${isComradeMode ? 'bg-red-500' : 'bg-indigo-400'}`} />
                    <span className="text-zinc-400 group-hover:text-zinc-200 transition-colors">
                        {repo.language || "Code"}
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 group-hover:text-zinc-300 transition-colors">
                        <Star size={12} /> {repo.stargazers_count}
                    </div>
                    <div className="flex items-center gap-1 group-hover:text-zinc-300 transition-colors">
                        <GitFork size={12} /> {repo.forks_count}
                    </div>
                </div>
            </div>
        </a>
    );
};

export default RepoCard;
