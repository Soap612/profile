import React from 'react';
import { SOCIAL_LINKS } from '../config/constants';

const SocialLinks = () => {
    return (
        <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map((link, i) => (
                <a
                    key={i}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-zinc-900/60 border border-white/[0.08] hover:border-white/[0.22] hover:bg-zinc-800/80 text-zinc-400 hover:text-white transition-all duration-200"
                    aria-label={link.label}
                >
                    <link.icon size={16} />
                </a>
            ))}
        </div>
    );
};

export default SocialLinks;
