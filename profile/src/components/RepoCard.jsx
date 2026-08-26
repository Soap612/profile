import React from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, ArrowUpRight } from 'lucide-react';

const RepoCard = ({ repo, isComradeMode }) => {
    return (
        <motion.a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 80 }}
            className="relative h-full flex flex-col justify-between p-5 rounded-xl bg-zinc-900/40 border border-white/5 group overflow-hidden hover:border-white/15 hover:bg-zinc-800/40 transition-all duration-300"
        >
            <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                    <h4 className={`font-bold text-zinc-100 truncate ${isComradeMode ? 'group-hover:text-yellow-400' : 'group-hover:text-zinc-50'} transition-colors tracking-tight`}>
                        {repo.name}
                    </h4>
                    <div className="p-1.5 rounded-full bg-white/5 text-zinc-500 group-hover:text-white transition-all">
                        <ArrowUpRight size={14} />
                    </div>
                </div>

                <p className="text-xs text-zinc-500 line-clamp-2 mb-4 h-8 leading-relaxed">
                    {repo.description || "No description available"}
                </p>

                <div className="flex items-center justify-between text-xs font-mono text-zinc-600">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-zinc-500" />
                        <span className="group-hover:text-zinc-400 transition-colors">{repo.language || "Code"}</span>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 group-hover:text-zinc-400 transition-colors">
                            <Star size={12} /> {repo.stargazers_count}
                        </div>
                        <div className="flex items-center gap-1 group-hover:text-zinc-400 transition-colors">
                            <GitFork size={12} /> {repo.forks_count}
                        </div>
                    </div>
                </div>
            </div>
        </motion.a>
    );
};

export default RepoCard;
