import React from 'react';
import { motion } from 'framer-motion';
import { Disc, Music2 } from 'lucide-react';

const BARS = [
    { heights: ['20%', '80%', '20%'], duration: 0.6, delay: 0 },
    { heights: ['35%', '100%', '30%'], duration: 0.8, delay: 0.08 },
    { heights: ['15%', '60%', '25%'], duration: 0.5, delay: 0.15 },
    { heights: ['30%', '95%', '40%'], duration: 0.7, delay: 0.04 },
    { heights: ['25%', '70%', '15%'], duration: 0.6, delay: 0.2 },
    { heights: ['45%', '100%', '35%'], duration: 0.9, delay: 0.12 },
    { heights: ['20%', '85%', '20%'], duration: 0.55, delay: 0.18 },
    { heights: ['35%', '65%', '40%'], duration: 0.75, delay: 0.06 },
    { heights: ['15%', '90%', '15%'], duration: 0.65, delay: 0.22 },
    { heights: ['30%', '75%', '25%'], duration: 0.7, delay: 0.14 },
];

const SpotifyVisualizer = ({ data }) => {
    if (!data) return null;

    const { song, artist, album_art_url } = data;

    return (
        <div className="relative w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#1DB954]/20 to-black p-4 border border-[#1DB954]/30 group">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0" />

            <div className="relative z-10 flex items-center gap-4">
                {/* Spinning Vinyl */}
                <motion.div
                    className="relative w-16 h-16 shrink-0"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                    <div className="absolute inset-0 rounded-full border-2 border-[#1DB954]/50 shadow-[0_0_15px_rgba(29,185,84,0.3)]" />
                    <img
                        src={album_art_url}
                        alt="Album Art"
                        className="w-full h-full rounded-full object-cover p-1"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-4 h-4 bg-zinc-900 rounded-full border border-zinc-700" />
                    </div>
                </motion.div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                        <Music2 size={10} className="text-[#1DB954]" />
                        <span className="text-[10px] font-bold text-[#1DB954] tracking-widest uppercase">Now Playing</span>
                    </div>
                    <h3 className="text-white font-bold truncate leading-tight mb-0.5">{song}</h3>
                    <p className="text-zinc-400 text-xs truncate">{artist}</p>
                </div>
            </div>

            {/* Audio Waveform */}
            <div className="relative z-10 mt-4 flex items-end justify-between h-8 gap-0.5 px-2 opacity-80">
                {BARS.map((bar, i) => (
                    <motion.div
                        key={i}
                        className="w-1 bg-[#1DB954] rounded-t-full shadow-[0_0_5px_rgba(29,185,84,0.5)]"
                        animate={{
                            height: bar.heights
                        }}
                        transition={{
                            duration: bar.duration,
                            repeat: Infinity,
                            repeatType: "mirror",
                            ease: "easeInOut",
                            delay: bar.delay
                        }}
                    />
                ))}
            </div>

            {/* Background Glow */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#1DB954]/20 blur-[50px] pointer-events-none" />
        </div>
    );
};

export default SpotifyVisualizer;
