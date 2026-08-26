import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

const NAV_LINKS = [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'Repos', href: '#repos' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);

            // Active section scroll spy
            const sectionIds = NAV_LINKS.map(link => link.href.substring(1));
            const scrollPos = window.scrollY + 250;

            for (let i = sectionIds.length - 1; i >= 0; i--) {
                const el = document.getElementById(sectionIds[i]);
                if (el && el.offsetTop <= scrollPos) {
                    setActiveSection(sectionIds[i]);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Prevent background scrolling when mobile menu is open
    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [mobileOpen]);

    const handleClick = (e, href) => {
        e.preventDefault();
        const sectionId = href.substring(1);
        const el = document.getElementById(sectionId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setActiveSection(sectionId);
            setMobileOpen(false);
        }
    };

    return (
        <>
            <motion.nav
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="fixed top-4 left-0 right-0 z-50 px-4 flex justify-center pointer-events-none"
            >
                {/* Desktop Nav */}
                <div className={`hidden md:flex pointer-events-auto items-center gap-1 px-2 py-1.5 rounded-full transition-all duration-300 ${
                    scrolled
                        ? 'bg-zinc-950/80 backdrop-blur-xl border border-white/10 shadow-lg shadow-black/30'
                        : 'bg-zinc-950/50 backdrop-blur-md border border-white/5'
                }`}>
                    {/* Avatar */}
                    <div className="w-7 h-7 rounded-full overflow-hidden border border-white/10 mr-1 shrink-0">
                        <img src={profileImg} alt="Methmika Manipura" className="w-full h-full object-cover" />
                    </div>

                    {NAV_LINKS.map((link) => {
                        const isActive = activeSection === link.href.substring(1);
                        return (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => handleClick(e, link.href)}
                                className={`relative px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 rounded-full ${
                                    isActive
                                        ? 'text-white'
                                        : 'text-zinc-400 hover:text-zinc-200'
                                }`}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="activeNavPill"
                                        className="absolute inset-0 bg-white/10 border border-white/15 rounded-full -z-10 shadow-sm"
                                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                    />
                                )}
                                {link.label}
                            </a>
                        );
                    })}
                </div>

                {/* Mobile Floating Pill Nav */}
                <div className={`flex md:hidden pointer-events-auto items-center justify-between w-full max-w-sm px-3.5 py-1.5 rounded-full transition-all duration-300 ${
                    scrolled
                        ? 'bg-zinc-950/90 backdrop-blur-xl border border-white/10 shadow-lg shadow-black/40'
                        : 'bg-zinc-950/60 backdrop-blur-md border border-white/5'
                }`}>
                    <div className="flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded-full overflow-hidden border border-white/10">
                            <img src={profileImg} alt="" className="w-full h-full object-cover" />
                        </div>
                        <span className="text-xs font-semibold text-zinc-300">Methmika</span>
                    </div>

                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="p-1.5 text-zinc-400 hover:text-white transition-colors"
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile menu overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 bg-black/90 backdrop-blur-xl md:hidden flex flex-col items-center justify-center gap-6"
                        onClick={() => setMobileOpen(false)}
                    >
                        {NAV_LINKS.map((link, i) => {
                            const isActive = activeSection === link.href.substring(1);
                            return (
                                <motion.a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => handleClick(e, link.href)}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className={`text-2xl font-medium transition-colors ${
                                        isActive ? 'text-white font-bold' : 'text-zinc-400 hover:text-white'
                                    }`}
                                >
                                    {link.label}
                                </motion.a>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
