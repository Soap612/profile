import React from 'react';
import { Github, ArrowUpRight } from 'lucide-react';
import { GITHUB_USERNAME } from '../config/constants';
import RepoCard from './RepoCard';

const RepoList = ({ repos, isComradeMode }) => {
    return (
        <div>
            <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                    <Github className="text-zinc-400" size={16} />
                    <h3 className="text-base font-bold text-zinc-100">
                        {isComradeMode ? 'Cadre Codebases' : 'Repositories'}
                    </h3>
                </div>
                <a
                    href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                >
                    <span>View all</span>
                    <ArrowUpRight size={12} />
                </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {repos.map((repo) => (
                    <RepoCard key={repo.id} repo={repo} isComradeMode={isComradeMode} />
                ))}
            </div>
        </div>
    );
};

export default RepoList;
