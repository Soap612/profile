import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Book } from 'lucide-react';
import { GAMES, COMMUNIST_WORKS } from '../config/constants';

const GameSlideshow = ({ isComradeMode }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const data = isComradeMode ? COMMUNIST_WORKS : GAMES;

    useEffect(() => {
        data.forEach((item) => {
            const img = new Image();
            img.src = item.image;
        });

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % data.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [data]);

    const currentItem = data[currentIndex];

    return (
        <div className={`relative w-full h-full ${isComradeMode ? 'aspect-[3/4]' : 'min-h-[220px]'} overflow-hidden rounded-2xl group flex flex-col justify-end p-5`}>
            {/* Slide Images */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    className="absolute inset-0 z-0"
                >
                    <img
                        src={currentItem.image}
                        alt={currentItem.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
                </motion.div>
            </AnimatePresence>

            {/* Content Overlay */}
            <div className="relative z-10 flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-2">
                    <div className="p-1.5 rounded-md bg-zinc-900/80 backdrop-blur-md border border-white/[0.1] text-zinc-300">
                        {isComradeMode ? (
                            <Book size={14} className="text-yellow-400" />
                        ) : (
                            <Gamepad2 size={14} className="text-zinc-300" />
                        )}
                    </div>
                    <span className="text-[10px] font-mono font-medium tracking-widest text-zinc-400 uppercase">
                        {isComradeMode ? "Required Theory" : "Current Obsessions"}
                    </span>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ delay: 0.1, duration: 0.3 }}
                    >
                        <h3 className="text-lg md:text-xl font-bold text-white leading-snug">
                            {currentItem.name}
                        </h3>
                        {isComradeMode && currentItem.author && (
                            <span className="block text-xs text-zinc-400 font-mono mt-0.5">{currentItem.author}</span>
                        )}
                    </motion.div>
                </AnimatePresence>

                {/* Progress Indicators */}
                <div className="flex items-center gap-1.5 mt-3">
                    {data.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentIndex(idx)}
                            className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                                idx === currentIndex
                                    ? (isComradeMode ? 'w-5 bg-yellow-500' : 'w-5 bg-white')
                                    : 'w-1 bg-white/20 hover:bg-white/40'
                            }`}
                            aria-label={`Slide ${idx + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GameSlideshow;
