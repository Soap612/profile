import React from 'react';
import { SOCIAL_LINKS } from '../config/constants';

const SocialLinks = () => {
    return (
        <>
            {SOCIAL_LINKS.map((link, i) => (
                <a
                    key={i}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block p-2.5 rounded-lg bg-zinc-800/50 border border-white/5 transition-all duration-300 hover:bg-zinc-700/50 hover:border-white/10 ${link.color}`}
                    aria-label={link.label}
                >
                    <link.icon size={18} />
                </a>
            ))}
        </>
    );
};

export default SocialLinks;
