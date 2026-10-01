import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Folder, Smartphone } from 'lucide-react';

const PROJECTS = [
    {
        title: "PulsePair — Couple Connection App",
        watermark: "PULSEPAIR",
        category: "Mobile App · Flutter",
        description: "A private shared space for couples. Real-time heart pulses, live location sharing, shared notes, and relationship widgets.",
        tech: ["Flutter", "Firebase", "Supabase", "iOS & Android"],
        url: "https://pulsepair.mintoweb.com",
        image: "/projects/1-right.png",
        isMobile: true,
        featured: true,
    },
    {
        title: "Kandawala Jems & Jewellers",
        watermark: "KANDAWALA",
        category: "E-Commerce",
        description: "A luxurious online store for handcrafted jewelry and gems, featuring a premium design and seamless shopping experience.",
        tech: ["Next.js", "Tailwind CSS", "E-Commerce"],
        url: "https://kandawala.com",
        image: "https://www.mintoweb.com/_next/image?url=%2Fprojects%2Fkandawala.png&w=1920&q=75",
        isMobile: false,
    },
    {
        title: "Marxist University",
        watermark: "MARXIST",
        category: "Education · CMS",
        description: "An educational platform dedicated to revolutionary theory and discussion, featuring a comprehensive digital library and event calendar.",
        tech: ["Next.js", "React", "CMS"],
        url: "https://marxistuni.org",
        image: "https://www.mintoweb.com/_next/image?url=%2Fprojects%2Fmarxistuni.png&w=1920&q=75",
        isMobile: false,
    },
    {
        title: "Minipura Cabs",
        watermark: "MINIPURA",
        category: "Transport Service",
        description: "The #1 cab and passenger transport platform in Ratnapura. Instant booking system tailored for high-conversion user experience.",
        tech: ["Next.js", "Booking System", "Tailwind CSS"],
        url: "https://cabs-ochre.vercel.app/",
        image: "https://www.mintoweb.com/_next/image?url=%2Fprojects%2Fminipura-cabs.png&w=1920&q=75",
        isMobile: false,
    },
    {
        title: "Pothpath — Open eLibrary",
        watermark: "POTHPATH",
        category: "Open Library",
        description: "Open-source community library platform. Search, explore, read, and upload community-curated Sinhala & English books in seconds.",
        tech: ["Next.js", "Supabase", "Tailwind CSS"],
        url: "https://elibrary-pothpath.vercel.app/",
        image: "https://www.mintoweb.com/_next/image?url=%2Fprojects%2Fpothpath.png&w=1920&q=75",
        isMobile: false,
    },
];

const ProjectCard = ({ project, index }) => (
    <motion.a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ delay: index * 0.08, type: "spring", stiffness: 60 }}
        className={`group block rounded-2xl overflow-hidden bg-zinc-900/40 border border-white/5 hover:border-white/15 transition-all duration-500 shadow-xl ${project.featured ? 'md:col-span-2' : ''
            }`}
    >
        {/* Mockup Showcase Container with Studio Spotlight */}
        <div className={`relative ${project.featured ? 'h-72 sm:h-80 md:h-96' : 'h-60 md:h-64'} w-full overflow-hidden bg-gradient-to-b from-zinc-800/25 via-zinc-900/60 to-zinc-950 flex items-center justify-center p-4 sm:p-6 select-none`}>

            {/* Top Studio Spotlight */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-white/[0.07] blur-3xl rounded-full pointer-events-none group-hover:bg-white/[0.12] transition-all duration-700" />

            {/* Subtle Grid Ambient Texture */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-40" />

            {/* Huge Background Watermark Text */}
            <div className="absolute top-6 inset-x-0 text-center font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-widest text-white/[0.04] group-hover:text-white/[0.08] uppercase pointer-events-none font-mono transition-colors duration-500">
                {project.watermark}
            </div>

            {/* Mockup Presentation */}
            {project.isMobile ? (
                /* Mobile Phone Mockup */
                <div className="relative z-10 h-full flex items-center justify-center transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-2">
                    <img
                        src={project.image}
                        alt={project.title}
                        className="h-full max-h-64 md:max-h-72 w-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] filter brightness-95 group-hover:brightness-100 transition-all"
                        loading="lazy"
                    />
                </div>
            ) : (
                /* Web 3D Angled Screen Display Mockup */
                <div
                    className="relative z-10 w-[92%] max-w-[340px] md:max-w-[400px] rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.9)] border border-white/10 bg-zinc-950 transition-all duration-500 group-hover:scale-[1.04] group-hover:-translate-y-2 group-hover:shadow-[0_30px_60px_rgba(0,0,0,0.95)]"
                    style={{
                        transform: "perspective(1000px) rotateX(12deg) rotateY(-4deg) rotateZ(1deg)",
                    }}
                >
                    {/* Browser Chassis Top Bar */}
                    <div className="h-5 bg-zinc-900/95 border-b border-white/10 flex items-center justify-between px-2.5">
                        <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-red-500/50" />
                            <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                            <div className="w-2 h-2 rounded-full bg-green-500/50" />
                        </div>
                        <div className="text-[9px] font-mono text-zinc-500 truncate max-w-[150px]">
                            {project.url.replace('https://', '')}
                        </div>
                        <div className="w-4" />
                    </div>
                    {/* Screen Viewport */}
                    <div className="h-32 md:h-36 overflow-hidden bg-zinc-900">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                            loading="lazy"
                        />
                    </div>
                </div>
            )}

            {/* Category badge */}
            <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase rounded-full bg-zinc-900/90 backdrop-blur-md text-zinc-300 border border-white/10 flex items-center gap-1">
                {project.isMobile && <Smartphone size={10} className="text-pink-400" />}
                {project.category}
            </span>

            {/* Arrow Launch Button */}
            <div className="absolute top-3 right-3 p-2 rounded-xl bg-zinc-900/90 backdrop-blur-md text-zinc-400 border border-white/10 group-hover:text-white group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300">
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
        </div>

        {/* Content Details */}
        <div className="p-6">
            <h3 className="text-base font-semibold text-zinc-100 mb-1.5 group-hover:text-white transition-colors">
                {project.title}
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-4 line-clamp-2">
                {project.description}
            </p>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                    <span
                        key={t}
                        className="px-2.5 py-0.5 text-[10px] font-medium text-zinc-400 bg-zinc-800/60 rounded-md border border-white/5"
                    >
                        {t}
                    </span>
                ))}
            </div>
        </div>
    </motion.a>
);

const Projects = () => {
    return (
        <div>
            <div className="flex items-center gap-3 mb-8">
                <Folder className="text-zinc-400" size={20} />
                <div>
                    <h2 className="text-xl font-bold text-zinc-100 leading-none">Featured Projects</h2>
                    <p className="text-xs text-zinc-500 font-mono mt-1">Web Apps · Mobile Apps · Digital Products</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {PROJECTS.map((project, i) => (
                    <ProjectCard key={project.title} project={project} index={i} />
                ))}
            </div>
        </div>
    );
};

export default Projects;
