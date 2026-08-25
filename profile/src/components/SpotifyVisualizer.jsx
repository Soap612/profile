import React from 'react';
import { motion } from 'framer-motion';
import { Music2, ExternalLink } from 'lucide-react';

const SpotifyVisualizer = ({ data }) => {
    if (!data) return null;

    const { song, artist, album_art_url, track_id } = data;
    const bars = [1, 2, 3, 4, 5, 6, 7, 8];

    return (
        <a
            href={track_id ? `https://open.spotify.com/track/${track_id}` : 'https://spotify.com'}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-white/[0.08] hover:border-emerald-500/30 hover:bg-zinc-800/60 transition-all group"
        >
            <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-white/[0.08]">
                    <img
                        src={album_art_url}
                        alt={song}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-[10px] font-mono text-emerald-400 font-medium uppercase tracking-wider">
                            Listening on Spotify
                        </span>
                    </div>
                    <h4 className="text-xs font-semibold text-zinc-100 truncate group-hover:text-white transition-colors">
                        {song}
                    </h4>
                    <p className="text-[11px] text-zinc-400 truncate">
                        {artist}
                    </p>
                </div>
            </div>

            {/* Subtle animated audio equalizer bars */}
            <div className="flex items-end gap-0.5 h-5 px-2 shrink-0">
                {bars.map((i) => (
                    <motion.div
                        key={i}
                        className="w-0.5 bg-emerald-400/80 rounded-full"
                        animate={{
                            height: ['20%', '90%', '35%', '80%', '20%'],
                        }}
                        transition={{
                            duration: 0.8 + (i % 3) * 0.2,
                            repeat: Infinity,
                            repeatType: 'reverse',
                            ease: 'easeInOut',
                            delay: i * 0.08,
                        }}
                    />
                ))}
            </div>
        </a>
    );
};

export default SpotifyVisualizer;
