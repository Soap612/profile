import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  MessageSquare,
  ExternalLink,
  X,
  Download,
  Command as CommandIcon,
  Sparkles,
  Globe,
  Clock,
  Code2,
  Send,
  MessageCircle,
  Radio,
  Layers,
  ArrowUpRight
} from 'lucide-react';

import { GITHUB_USERNAME, MESSAGING_APPS, BUSINESS_HOURS, DISCORD_ID } from './config/constants';
import { useLanyard } from './hooks/useLanyard';
import GlowingCard from './components/GlowingCard';
import SocialLinks from './components/SocialLinks';
import Skills from './components/Skills';
import ContactForm from './components/ContactForm';
import RepoList from './components/RepoList';
import FeaturedProjects from './components/FeaturedProjects';
import RepairServices from './components/RepairServices';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import SpotifyVisualizer from './components/SpotifyVisualizer';
import PixelSnow from './components/PixelSnow';
import profileImg from './assets/profile.jpg';

export default function App() {
  const [expandedProfile, setExpandedProfile] = useState(false);
  const [isComradeMode, setIsComradeMode] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [repos, setRepos] = useState([]);
  const [time, setTime] = useState(new Date());

  // Real-time Discord & Spotify status from Lanyard
  const lanyardData = useLanyard(DISCORD_ID);

  // Global Ctrl+K / Cmd+K Command Palette hotkey
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  // Konami Code Listener (8-arrow sequence)
  useEffect(() => {
    const konamiCode = [
      "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
      "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight"
    ];
    let cursor = 0;

    const handleKeyDown = (e) => {
      if (e.key === konamiCode[cursor]) {
        cursor++;
        if (cursor === konamiCode.length) {
          setIsComradeMode(prev => !prev);
          cursor = 0;
        }
      } else {
        cursor = 0;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Comrade Mode Audio
  useEffect(() => {
    let audio = null;

    if (isComradeMode) {
      audio = new Audio("/Communist World Anthem (Internationale, short version).mp3");
      audio.volume = 0.35;
      audio.play().catch(e => console.error("Error playing anthem:", e));
    }

    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, [isComradeMode]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Theme accents based on mode
  const glowRGB = isComradeMode ? "220, 38, 38" : "99, 102, 241";

  // Clock
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // GitHub Repos Fetch
  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setRepos(data);
        }
      })
      .catch(err => console.error("Error fetching repos:", err));
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div
      className={`min-h-screen relative overflow-hidden ${
        isComradeMode ? 'bg-[#0d0404] text-red-100' : 'bg-[#070709] text-zinc-100'
      } font-sans antialiased transition-colors duration-700`}
    >
      {/* Pixel Snow & Atmospheric Aurora Background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Pixel Snow Particle Layer */}
        <div className="absolute inset-0 z-0 opacity-40">
          <PixelSnow
            color="#ffffff"
            flakeSize={0.01}
            minFlakeSize={1.25}
            pixelResolution={200}
            speed={1}
            depthFade={8}
            farPlane={20}
            brightness={1}
            gamma={0.4545}
            density={0.3}
            variant="square"
            direction={125}
            style={{ width: '100vw', height: '100vh', position: 'absolute', top: 0, left: 0 }}
          />
        </div>

        {/* Violet / Indigo Aurora top-left */}
        <div
          className={`absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full blur-[130px] animate-aurora-1 pointer-events-none ${
            isComradeMode
              ? 'bg-gradient-to-br from-red-600/20 via-yellow-600/10 to-transparent'
              : 'bg-gradient-to-br from-indigo-600/18 via-purple-600/12 to-transparent'
          }`}
        />
        {/* Cyan / Teal Aurora top-right */}
        <div
          className={`absolute top-1/4 -right-32 w-[550px] h-[550px] rounded-full blur-[140px] animate-aurora-2 pointer-events-none ${
            isComradeMode
              ? 'bg-gradient-to-bl from-amber-600/15 via-red-600/10 to-transparent'
              : 'bg-gradient-to-bl from-cyan-500/12 via-teal-500/8 to-transparent'
          }`}
        />
        {/* Deep Violet Aura bottom-left */}
        <div
          className={`absolute bottom-1/4 -left-20 w-[650px] h-[650px] rounded-full blur-[150px] animate-aurora-1 pointer-events-none ${
            isComradeMode
              ? 'bg-gradient-to-tr from-red-700/15 via-rose-600/10 to-transparent'
              : 'bg-gradient-to-tr from-violet-600/12 via-indigo-600/8 to-transparent'
          }`}
        />
      </div>

      {/* Scroll Progress Bar */}
      <motion.div
        className={`fixed top-0 left-0 right-0 h-[2px] origin-left z-[200] ${
          isComradeMode ? 'bg-yellow-500' : 'bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400'
        }`}
        style={{ scaleX }}
      />

      {/* Floating Minimal Navbar */}
      <Navbar
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        isComradeMode={isComradeMode}
      />

      {/* Command Palette Modal */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onToggleComradeMode={() => setIsComradeMode(prev => !prev)}
        isComradeMode={isComradeMode}
      />

      {/* Expanded Profile Modal */}
      <AnimatePresence>
        {expandedProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl"
            onClick={() => setExpandedProfile(false)}
          >
            <motion.div
              layoutId="profile-container"
              className="relative w-full max-w-3xl max-h-[85vh] bg-zinc-900/90 backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col md:flex-row items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full md:w-1/2 h-72 md:h-full relative overflow-hidden bg-black/40">
                <motion.img
                  layoutId="profile-image"
                  src={profileImg}
                  alt="Methmika Manipura"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1 tracking-tight">
                    Methmika Manipura
                  </h2>
                  <p className="text-xs text-zinc-400 font-mono mb-4">
                    {isComradeMode ? 'COMMAND // CADRE_612' : 'Creative Developer & CS Undergrad'}
                  </p>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Undergraduate at IIT Colombo / Westminster. Building performant web interfaces, clean digital systems, and computer hardware diagnostics.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-400">Dehiwala, Sri Lanka</span>
                  <a
                    href="/cv.pdf"
                    download="Methmika_Manipura_CV.pdf"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-200 hover:text-white underline underline-offset-4"
                  >
                    <Download size={12} /> Download CV
                  </a>
                </div>

                <button
                  onClick={() => setExpandedProfile(false)}
                  className="absolute top-4 right-4 p-2 bg-zinc-800/80 hover:bg-zinc-700/80 rounded-full text-zinc-300 hover:text-white transition-colors"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-6xl mx-auto pt-24 pb-12 px-4 md:px-8 lg:px-12">
        {/* Main Bento Hero Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* Left Bento: Profile Dossier Card (7 cols) */}
          <motion.div variants={itemVariants} className="lg:col-span-7 h-full">
            <GlowingCard
              className="flex flex-col justify-between h-full"
              glowRGB={glowRGB}
            >
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  {/* Avatar with radiant border */}
                  <div
                    className="relative inline-block cursor-pointer group"
                    onClick={() => setExpandedProfile(true)}
                  >
                    <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 opacity-60 group-hover:opacity-100 blur-sm transition-opacity duration-300" />
                    <motion.div
                      layoutId="profile-container"
                      className="w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden border border-white/20 shadow-xl relative z-10 bg-zinc-900"
                    >
                      <motion.img
                        layoutId="profile-image"
                        src={profileImg}
                        alt="Methmika Manipura"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </motion.div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsCommandPaletteOpen(true)}
                      className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900/90 border border-white/[0.08] hover:border-white/[0.2] text-[11px] font-mono text-zinc-400 hover:text-zinc-200 transition-colors"
                    >
                      <CommandIcon size={11} />
                      <span>Ctrl+K</span>
                    </button>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900/90 border border-white/[0.08] text-[11px] font-mono text-zinc-300">
                      <span className="text-indigo-400">@</span>
                      <span className="font-semibold">{isComradeMode ? "PARTY #612" : "Soap612"}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
                    <span>{isComradeMode ? "Comrade " : "Methmika "}</span>
                    <span className={isComradeMode ? "text-yellow-400" : "text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-indigo-200"}>
                      Manipura
                    </span>
                  </h1>

                  <p className="text-xs text-zinc-400 font-mono leading-relaxed">
                    Full-stack creative engineer building clean digital systems &amp; hardware solutions.
                  </p>
                </div>

                {/* Spotify Live Activity if active */}
                {lanyardData?.listening_to_spotify && (
                  <SpotifyVisualizer data={lanyardData.spotify} />
                )}
              </div>

              {/* Social links + CV download in one unified row */}
              <div className="mt-6 flex gap-3 flex-wrap items-center justify-between pt-5 border-t border-white/[0.06]">
                <SocialLinks />

                {!isComradeMode && (
                  <a
                    href="/cv.pdf"
                    download="Methmika_Manipura_CV.pdf"
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white hover:bg-zinc-100 text-zinc-950 text-xs font-mono font-bold transition-all shadow-sm"
                  >
                    <Download size={12} />
                    <span>CV</span>
                  </a>
                )}
              </div>

              {/* Minimalist Inline System Metadata Strip */}
              <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between flex-wrap gap-2 text-xs font-mono text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <Globe size={11} className="text-indigo-400" />
                  <span className="text-zinc-200">Dehiwala, LK</span>
                </div>
                <span className="text-zinc-700">·</span>
                <div className="flex items-center gap-1.5">
                  <Clock size={11} className="text-cyan-400" />
                  <span className="text-zinc-200 font-mono">
                    {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
                  </span>
                </div>
                <span className="text-zinc-700">·</span>
                <span className="text-zinc-200">3+ Yrs Exp</span>
                <span className="text-zinc-700">·</span>
                <span className="text-zinc-200">20+ Shipped</span>
              </div>
            </GlowingCard>
          </motion.div>

          {/* Right Bento: Interactive Tech Arsenal (Option B: 3D Orbit & Matrix) (5 cols) */}
          <motion.div id="stack-section" variants={itemVariants} className="lg:col-span-5 h-full">
            <GlowingCard className="h-full" glowRGB={glowRGB}>
              <Skills isComradeMode={isComradeMode} />
            </GlowingCard>
          </motion.div>
        </motion.div>

        {/* Direct Dispatch Communication Channels (Minimal Row) */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="show"
          className="mt-4 md:mt-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {MESSAGING_APPS.map((app, i) => (
              <a
                key={i}
                href={app.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`glass-card px-4 py-3 rounded-xl flex items-center justify-between border border-white/[0.06] ${app.border} ${app.bg} transition-all duration-200 group`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-900/80 border border-white/[0.06] flex items-center justify-center text-zinc-300 group-hover:text-white transition-colors">
                    <app.icon size={15} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-zinc-200 group-hover:text-white transition-colors block">
                      {app.label}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400">
                      {app.sublabel}
                    </span>
                  </div>
                </div>

                <ArrowUpRight size={13} className="text-zinc-400 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Full Width Sections */}
        <motion.div
          className="mt-6 space-y-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Featured Production Projects Showcase */}
          <motion.div variants={itemVariants}>
            <GlowingCard className="w-full" glowRGB={glowRGB}>
              <FeaturedProjects isComradeMode={isComradeMode} />
            </GlowingCard>
          </motion.div>

          {/* Latest Repositories */}
          <motion.div variants={itemVariants}>
            <GlowingCard className="w-full" glowRGB={glowRGB}>
              <RepoList repos={repos} isComradeMode={isComradeMode} />
            </GlowingCard>
          </motion.div>

          {/* Hardware & Systems Repair Services */}
          <motion.div id="services-section" variants={itemVariants}>
            <GlowingCard className="w-full" glowRGB={glowRGB}>
              <RepairServices isComradeMode={isComradeMode} />
            </GlowingCard>
          </motion.div>

          {/* Contact Dispatch Form */}
          <motion.div id="contact-section" variants={itemVariants}>
            <GlowingCard className="w-full" glowRGB={glowRGB}>
              <ContactForm isComradeMode={isComradeMode} />
            </GlowingCard>
          </motion.div>
        </motion.div>
      </div>

      {/* Minimal Footer */}
      <footer className="mt-16 pb-12 px-4 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-400 text-xs font-mono">
            © {new Date().getFullYear()} <span className="text-zinc-200">Methmika Manipura</span>. Crafted with precision &amp; care.
          </p>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-zinc-400 text-xs font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
              <span>Engineered in Sri Lanka</span>
            </div>

            <button
              onClick={() => setIsComradeMode(prev => !prev)}
              className="text-[11px] font-mono text-zinc-400 hover:text-zinc-300 transition-colors"
              title="Konami Code Easter Egg"
            >
              {isComradeMode ? '☭ UNION' : 'PROT // 612'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}