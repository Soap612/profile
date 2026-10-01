import React from 'react';
import { motion } from 'framer-motion';

const GlowingCard = ({ children, className = "", delay = 0, ...props }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay, ease: "easeOut" }}
            className={`glass-card rounded-2xl p-6 relative group ${className}`}
            {...props}
        >
            {/* Subtle border glow on hover */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border border-white/10" />
            <div className="relative z-10 h-full">
                {children}
            </div>
        </motion.div>
    );
};

export default GlowingCard;
