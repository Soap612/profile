import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  MessageSquare,
  ExternalLink,
  Download
} from 'lucide-react';

import { GITHUB_USERNAME, MESSAGING_APPS, BUSINESS_HOURS } from './config/constants';
import GlowingCard from './components/GlowingCard';
import SocialLinks from './components/SocialLinks';
import Skills from './components/Skills';
import ContactForm from './components/ContactForm';
import RepoList from './components/RepoList';
import RepairServices from './components/RepairServices';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import profileImg from './assets/profile.jpg';

export default function App() {
  // Comrade Mode State
  const [isComradeMode, setIsComradeMode] = useState(false);
  const [repos, setRepos] = useState([]);

  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const scrollBarScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Konami Code Listener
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
      audio.volume = 0.4;
      audio.play().catch(e => console.error("Error playing anthem:", e));
    }

    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, [isComradeMode]);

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

  // Theme colors for Comrade Mode
  const accentColor = isComradeMode ? "text-yellow-500" : "text-zinc-400";

  const sectionVariants = {
    hidden: { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "tween", ease: "easeOut", duration: 0.35 },
    },
  };

  return (
    <div
      className={`min-h-screen ${isComradeMode ? 'bg-red-950' : 'bg-[#09090b]'} text-zinc-100 transition-colors duration-1000`}
    >
      {/* Scroll Progress Bar (hidden on mobile to prevent scroll thread contention) */}
      <motion.div
        className={`hidden md:block fixed top-0 left-0 right-0 h-[2px] origin-left z-[200] ${
          isComradeMode
            ? 'bg-gradient-to-r from-red-600 to-yellow-400'
            : 'bg-gradient-to-r from-zinc-600 via-zinc-400 to-zinc-600'
        }`}
        style={{ scaleX: scrollBarScaleX }}
      />

      {/* Navbar */}
      <Navbar />

      {/* Subtle background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-zinc-800/20 rounded-full blur-[40px] md:blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-8">

        {/* ═══ HERO SECTION ═══ */}
        <section id="home" className="pt-24 pb-12 sm:pt-32 sm:pb-16 md:pt-40 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {/* Profile avatar */}
            <div className="mb-6">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                <img
                  src={profileImg}
                  alt="Methmika Manipura"
                  loading="lazy"
                  decoding="async"
                  width="64"
                  height="64"
                  className={`w-full h-full object-cover ${isComradeMode ? "sepia grayscale contrast-125" : ""}`}
                />
              </div>
            </div>

            {/* Name */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-3">
              <span className="text-white">{isComradeMode ? "Comrade" : "Methmika"}</span>{' '}
              <span className={isComradeMode ? "text-yellow-400" : "text-zinc-500"}>Manipura</span>
            </h1>

            {/* Subtitle */}
            <p className="text-zinc-400 text-base md:text-lg max-w-xl mb-7 leading-relaxed">
              {isComradeMode
                ? "Serving the Union. Party Member #612."
                : "Developer & CS student at IIT Sri Lanka (University of Westminster, UK). Building web and mobile apps."
              }
            </p>

            {/* Social + CV row */}
            <div className="flex gap-2.5 items-center flex-wrap">
              <SocialLinks />
              {!isComradeMode && (
                <a
                  href="/cv.pdf"
                  download="Methmika_Manipura_CV.pdf"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-800/60 hover:bg-zinc-700/60 border border-white/5 hover:border-white/10 text-zinc-300 hover:text-white text-sm font-medium transition-all duration-300"
                >
                  <Download size={14} />
                  Download CV
                </a>
              )}
            </div>
          </motion.div>
        </section>

        {/* Divider */}
        <div className="border-t border-white/5" />

        {/* ═══ CHAT + SKILLS ROW ═══ */}
        <section className="py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Chat Card */}
            <motion.div variants={sectionVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <GlowingCard className="h-full">
                <div className="flex flex-col h-full">
                  <div className="flex items-center gap-3 mb-5">
                    <MessageSquare className={isComradeMode ? "text-yellow-400" : "text-zinc-400"} size={18} />
                    <h3 className="text-base font-semibold">Chat</h3>
                  </div>
                  <div className="space-y-2.5 flex-1">
                    {MESSAGING_APPS.map((app, i) => {
                      const isWhatsApp = app.label === "WhatsApp";
                      let status = null;

                      if (isWhatsApp) {
                        const srilankaTime = new Date(new Date().toLocaleString("en-US", { timeZone: BUSINESS_HOURS.timezone }));
                        const currentHour = srilankaTime.getHours();
                        const isOnline = currentHour >= BUSINESS_HOURS.start && currentHour < BUSINESS_HOURS.end;
                        status = {
                          text: isOnline ? "ONLINE" : "OFFLINE",
                          color: isOnline ? "bg-green-500" : "bg-zinc-600",
                        };
                      }

                      return (
                        <a
                          key={i}
                          href={app.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 p-3 rounded-lg bg-zinc-800/30 border border-white/[0.03] transition-all hover:bg-zinc-800/50 hover:border-white/5 group"
                        >
                          <app.icon size={16} className="text-zinc-400 shrink-0" />
                          <div className="flex flex-col">
                            <span className="text-sm font-medium text-zinc-300">{app.label}</span>
                            {isWhatsApp && (
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <div className={`w-1.5 h-1.5 rounded-full ${status.color}`} />
                                <span className={`text-[9px] font-semibold tracking-wider ${status.text === 'ONLINE' ? 'text-green-500' : 'text-zinc-600'}`}>
                                  {status.text}
                                </span>
                              </div>
                            )}
                          </div>
                          <ExternalLink size={12} className="ml-auto text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </GlowingCard>
            </motion.div>

            {/* Skills Card */}
            <motion.div variants={sectionVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <GlowingCard className="h-full">
                <Skills />
              </GlowingCard>
            </motion.div>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t border-white/5" />

        {/* ═══ PROJECTS ═══ */}
        <section id="projects" className="py-12 md:py-16">
          <motion.div variants={sectionVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <Projects />
          </motion.div>
        </section>

        {/* Divider */}
        <div className="border-t border-white/5" />

        {/* ═══ GITHUB REPOS ═══ */}
        <section id="repos" className="py-12 md:py-16">
          <motion.div variants={sectionVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <RepoList repos={repos} isComradeMode={isComradeMode} />
          </motion.div>
        </section>

        {/* Divider */}
        <div className="border-t border-white/5" />

        {/* ═══ SERVICES ═══ */}
        <section id="services" className="py-12 md:py-16">
          <motion.div variants={sectionVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <RepairServices isComradeMode={isComradeMode} />
          </motion.div>
        </section>

        {/* Divider */}
        <div className="border-t border-white/5" />

        {/* ═══ CONTACT ═══ */}
        <section id="contact" className="py-12 md:py-16">
          <motion.div variants={sectionVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <ContactForm isComradeMode={isComradeMode} />
          </motion.div>
        </section>
      </div>

      {/* Footer */}
      <footer className="pb-10 px-5">
        <div className="max-w-4xl mx-auto border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-zinc-600 text-xs font-mono">
            © 2026 <span className="text-zinc-500">Methmika Manipura</span>
          </p>
          <div className="flex items-center gap-1.5 text-zinc-700 text-xs font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
            All systems operational
          </div>
        </div>
      </footer>
    </div>
  );
}