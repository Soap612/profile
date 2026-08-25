import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const GlowingCard = ({ children, className = "", delay = 0, glowRGB = "99, 102, 241", ...props }) => {
    const ref = useRef(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    function onMouseMove(e) {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        setMousePosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    }

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={onMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`glass-card rounded-2xl p-6 relative overflow-hidden transition-colors duration-300 ${className}`}
            {...props}
        >
            {/* Subtle, elegant ambient highlight on hover */}
            <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                    opacity: isHovered ? 1 : 0,
                    background: `radial-gradient(450px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(${glowRGB}, 0.06), transparent 70%)`,
                }}
            />

            <div className="relative z-10 h-full">
                {children}
            </div>
        </motion.div>
    );
};

export default GlowingCard;
