import React, { useEffect, useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Orbit, Grid3X3, Sparkles } from 'lucide-react';
import { SKILLS } from '../config/constants';

export default function Skills({ isComradeMode }) {
  const [viewMode, setViewMode] = useState('orbit'); // 'orbit' | 'matrix'
  const [activeCategory, setActiveCategory] = useState('All');
  const [isHovered, setIsHovered] = useState(false);

  const containerRef = useRef(null);
  const rotationRef = useRef({ x: 0.2, y: 0.3 });
  const momentumRef = useRef({ x: 0.003, y: 0.004 });
  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const requestRef = useRef();

  const categories = ['All', 'Frontend', 'Backend', 'Cloud & Tools'];

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'All') return SKILLS;
    return SKILLS.filter(s => s.category === activeCategory);
  }, [activeCategory]);

  // Compute 3D spherical Fibonacci coordinates for orbit view
  const sphereItems = useMemo(() => {
    const phi = Math.PI * (3 - Math.sqrt(5));
    const n = SKILLS.length;

    return SKILLS.map((skill, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = phi * i;

      return {
        ...skill,
        x: Math.cos(theta) * radius,
        y: y,
        z: Math.sin(theta) * radius,
        ref: React.createRef(),
      };
    });
  }, []);

  // 3D Orbital Animation Loop
  useEffect(() => {
    if (viewMode !== 'orbit') return;

    const animate = () => {
      // Auto-rotation when not dragging
      if (!isDragging.current) {
        rotationRef.current.x += momentumRef.current.x;
        rotationRef.current.y += momentumRef.current.y;
        momentumRef.current.x *= 0.985;
        momentumRef.current.y *= 0.985;

        // Maintain gentle base continuous idle spin
        if (Math.abs(momentumRef.current.x) < 0.002) momentumRef.current.x = 0.002;
        if (Math.abs(momentumRef.current.y) < 0.003) momentumRef.current.y = 0.003;
      }

      const rx = rotationRef.current.x;
      const ry = rotationRef.current.y;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);

      sphereItems.forEach(item => {
        if (!item.ref.current) return;

        // Rotate in 3D space
        const y1 = item.y * cosX - item.z * sinX;
        const z1 = item.z * cosX + item.y * sinX;

        const x2 = item.x * cosY - z1 * sinY;
        const z2 = z1 * cosY + item.x * sinY;

        // Dynamic scale & depth projection
        const scale = (z2 + 2.2) / 3.2;
        const opacity = Math.max(0.25, (z2 + 1.6) / 2.6);
        const blur = Math.max(0, (1 - scale) * 4);

        const radiusX = 155;
        const radiusY = 105;
        const translateX = x2 * radiusX;
        const translateY = y1 * radiusY;

        item.ref.current.style.transform = `translate(-50%, -50%) translate3d(${translateX}px, ${translateY}px, ${z2 * 105}px) scale(${scale})`;
        item.ref.current.style.opacity = opacity;
        item.ref.current.style.filter = `blur(${blur}px)`;
        item.ref.current.style.zIndex = Math.floor((z2 + 2) * 100);
      });

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [sphereItems, viewMode]);

  // Mouse & Touch interaction for Orbit
  const handlePointerDown = (e) => {
    isDragging.current = true;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
    dragStart.current = { x: clientX, y: clientY };
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current) {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
      const normX = (clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const normY = (clientY - rect.top - rect.height / 2) / (rect.height / 2);

      momentumRef.current = {
        x: normY * 0.006,
        y: -normX * 0.006,
      };
      return;
    }

    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
    const deltaX = clientX - dragStart.current.x;
    const deltaY = clientY - dragStart.current.y;

    rotationRef.current.y += deltaX * 0.007;
    rotationRef.current.x -= deltaY * 0.007;

    momentumRef.current = {
      x: -deltaY * 0.002,
      y: deltaX * 0.002,
    };

    dragStart.current = { x: clientX, y: clientY };
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  return (
    <div className="h-full flex flex-col justify-between select-none">
      {/* Minimal Header */}
      <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <Sparkles size={14} className="text-zinc-400" />
          <h3 className="text-sm font-bold text-zinc-100">
            {isComradeMode ? 'Cadre Arsenal' : 'Stack'}
          </h3>
        </div>

        {/* Minimal View Toggle */}
        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-zinc-900/80 border border-white/[0.08]">
          <button
            onClick={() => setViewMode('orbit')}
            className={`px-2 py-0.5 rounded-md text-[11px] font-mono transition-all ${
              viewMode === 'orbit'
                ? 'bg-zinc-800 text-white font-medium shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Orbit
          </button>
          <button
            onClick={() => setViewMode('matrix')}
            className={`px-2 py-0.5 rounded-md text-[11px] font-mono transition-all ${
              viewMode === 'matrix'
                ? 'bg-zinc-800 text-white font-medium shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Grid
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative flex-1 min-h-[280px] flex items-center justify-center overflow-hidden my-2">
        <AnimatePresence mode="wait">
          {viewMode === 'orbit' ? (
            <motion.div
              key="orbit-view"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              ref={containerRef}
              className="w-full h-full min-h-[280px] relative flex items-center justify-center cursor-grab active:cursor-grabbing preserve-3d"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Subtle ambient core glow in center of sphere */}
              <div className="absolute w-40 h-40 rounded-full bg-gradient-to-tr from-indigo-500/10 via-cyan-500/10 to-transparent blur-2xl pointer-events-none" />

              {/* 3D Orbiting Items */}
              <div className="relative w-full h-full preserve-3d">
                {sphereItems.map((item, i) => (
                  <div
                    key={i}
                    ref={item.ref}
                    className="absolute top-1/2 left-1/2 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900/90 border border-white/[0.1] shadow-xl backdrop-blur-md transition-shadow duration-300 hover:border-white/40 will-change-transform group"
                    style={{
                      boxShadow: `0 4px 20px -2px ${item.bgGlow}`,
                    }}
                  >
                    <item.icon size={15} className={`${item.color} shrink-0 transition-transform group-hover:scale-110`} />
                    <span className="text-xs font-semibold text-zinc-100 tracking-tight whitespace-nowrap">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Interactive hint */}
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-mono text-zinc-400 bg-zinc-950/70 px-2.5 py-0.5 rounded-full border border-white/[0.05] pointer-events-none backdrop-blur-sm">
                Drag or hover to rotate orbit
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="matrix-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="w-full h-full flex flex-col justify-between gap-3 py-1"
            >
              {/* Category Filter Pills */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all duration-150 ${
                      activeCategory === cat
                        ? 'bg-zinc-200 text-zinc-950 font-semibold'
                        : 'bg-zinc-900/60 text-zinc-400 hover:text-zinc-200 border border-white/[0.05]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Skill Matrix Tiles */}
              <div className="grid grid-cols-2 gap-2 overflow-y-auto max-h-[270px] pr-1">
                {filteredSkills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-900/60 border border-white/[0.06] hover:border-white/[0.2] transition-all duration-200 group"
                    style={{
                      background: `linear-gradient(135deg, rgba(24, 24, 27, 0.7) 0%, rgba(18, 18, 22, 0.9) 100%)`,
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border border-white/[0.06] transition-transform group-hover:scale-105"
                        style={{ backgroundColor: skill.bgGlow }}
                      >
                        <skill.icon size={14} className={skill.color} />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-xs font-semibold text-zinc-200 group-hover:text-white truncate">
                          {skill.name}
                        </span>
                        <span className="text-[9px] font-mono text-zinc-400">
                          {skill.category}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
