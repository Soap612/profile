import {
    Github,
    Instagram,
    Facebook,
    Linkedin,
    MessageCircle,
    Send,
    MessageSquare,
    Code2,
    Layout,
    Globe,
    Server,
    Zap,
    Database,
    Cloud,
    Box,
    Sparkles,
    GitBranch,
    Terminal,
    Cpu
} from 'lucide-react';

export const DISCORD_ID = "934845738322636880"; // Soap's ID
export const GITHUB_USERNAME = "Soap612";

export const BUSINESS_HOURS = {
    start: 8, // 8 AM
    end: 22,   // 10 PM
    timezone: "Asia/Colombo" // User is in Sri Lanka
};

export const SOCIAL_LINKS = [
    { icon: Github, href: "https://github.com/Soap612", label: "GitHub", color: "hover:text-white hover:bg-white/10 hover:border-white/30" },
    { icon: Instagram, href: "https://www.instagram.com/methmikamanipura/", label: "Instagram", color: "hover:text-pink-400 hover:bg-pink-500/10 hover:border-pink-500/30" },
    { icon: Facebook, href: "https://web.facebook.com/profile.php?id=100089018156380", label: "Facebook", color: "hover:text-blue-400 hover:bg-blue-500/10 hover:border-blue-500/30" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/methmika-manipura-77ab9028b", label: "LinkedIn", color: "hover:text-sky-400 hover:bg-sky-500/10 hover:border-sky-500/30" },
];

export const MESSAGING_APPS = [
    {
        icon: MessageCircle,
        href: "https://wa.me/94767067892",
        label: "WhatsApp",
        sublabel: "Instant Message",
        theme: "emerald",
        badge: "Active",
        glow: "rgba(16, 185, 129, 0.25)",
        border: "hover:border-emerald-500/40",
        bg: "hover:bg-emerald-950/20"
    },
    {
        icon: Send,
        href: "https://t.me/soap612",
        label: "Telegram",
        sublabel: "@soap612",
        theme: "sky",
        badge: "Direct DM",
        glow: "rgba(14, 165, 233, 0.25)",
        border: "hover:border-sky-500/40",
        bg: "hover:bg-sky-950/20"
    },
    {
        icon: MessageSquare,
        href: "https://discord.com/users/934845738322636880",
        label: "Discord",
        sublabel: "Soap612",
        theme: "indigo",
        badge: "Live Status",
        glow: "rgba(99, 102, 241, 0.25)",
        border: "hover:border-indigo-500/40",
        bg: "hover:bg-indigo-950/20"
    },
];

export const SKILLS = [
    { name: "React", icon: Layout, category: "Frontend", color: "text-cyan-400", bgGlow: "rgba(34, 211, 238, 0.15)", border: "border-cyan-500/30", textGlow: "#22d3ee" },
    { name: "TypeScript", icon: Code2, category: "Frontend", color: "text-blue-400", bgGlow: "rgba(96, 165, 250, 0.15)", border: "border-blue-500/30", textGlow: "#60a5fa" },
    { name: "Next.js", icon: Globe, category: "Frontend", color: "text-zinc-100", bgGlow: "rgba(255, 255, 255, 0.15)", border: "border-white/30", textGlow: "#ffffff" },
    { name: "JavaScript", icon: Code2, category: "Frontend", color: "text-amber-400", bgGlow: "rgba(251, 191, 36, 0.15)", border: "border-amber-500/30", textGlow: "#fbbf24" },
    { name: "TailwindCSS", icon: Sparkles, category: "Frontend", color: "text-sky-400", bgGlow: "rgba(56, 189, 248, 0.15)", border: "border-sky-500/30", textGlow: "#38bdf8" },
    { name: "Node.js", icon: Server, category: "Backend", color: "text-emerald-400", bgGlow: "rgba(52, 211, 153, 0.15)", border: "border-emerald-500/30", textGlow: "#34d399" },
    { name: "Python", icon: Zap, category: "Backend", color: "text-orange-400", bgGlow: "rgba(251, 146, 60, 0.15)", border: "border-orange-500/30", textGlow: "#fb923c" },
    { name: "Supabase", icon: Database, category: "Backend", color: "text-teal-400", bgGlow: "rgba(45, 212, 191, 0.15)", border: "border-teal-500/30", textGlow: "#2dd4bf" },
    { name: "PocketBase", icon: Database, category: "Backend", color: "text-cyan-300", bgGlow: "rgba(103, 232, 249, 0.15)", border: "border-cyan-400/30", textGlow: "#67e8f9" },
    { name: "Docker", icon: Box, category: "Cloud & Tools", color: "text-blue-400", bgGlow: "rgba(96, 165, 250, 0.15)", border: "border-blue-500/30", textGlow: "#60a5fa" },
    { name: "AWS", icon: Cloud, category: "Cloud & Tools", color: "text-amber-500", bgGlow: "rgba(245, 158, 11, 0.15)", border: "border-amber-500/30", textGlow: "#f59e0b" },
    { name: "Git & GitHub", icon: GitBranch, category: "Cloud & Tools", color: "text-purple-400", bgGlow: "rgba(192, 132, 252, 0.15)", border: "border-purple-500/30", textGlow: "#c084fc" },
    { name: "Linux / OS", icon: Terminal, category: "Cloud & Tools", color: "text-rose-400", bgGlow: "rgba(251, 113, 133, 0.15)", border: "border-rose-500/30", textGlow: "#fb7185" },
    { name: "REST APIs", icon: Cpu, category: "Backend", color: "text-indigo-400", bgGlow: "rgba(129, 140, 248, 0.15)", border: "border-indigo-500/30", textGlow: "#818cf8" }
];

export const GAMES = [
    { name: "The Witcher 3", id: "292030", image: "https://steamcdn-a.akamaihd.net/steam/apps/292030/capsule_616x353.jpg" },
    { name: "Red Dead Redemption 2", id: "1174180", image: "https://steamcdn-a.akamaihd.net/steam/apps/1174180/capsule_616x353.jpg" },
    { name: "Assassin's Creed: Black Flag", id: "242050", image: "/blackflag.jpg" },
    { name: "Assassin's Creed: Unity", id: "289650", image: "https://steamcdn-a.akamaihd.net/steam/apps/289650/capsule_616x353.jpg" },
    { name: "Assassin's Creed II", id: "33230", image: "https://steamcdn-a.akamaihd.net/steam/apps/33230/capsule_616x353.jpg" },
    { name: "Assassin's Creed III", id: "911400", image: "https://steamcdn-a.akamaihd.net/steam/apps/911400/capsule_616x353.jpg" },
    { name: "Forza Horizon 5", id: "1551360", image: "https://steamcdn-a.akamaihd.net/steam/apps/1551360/capsule_616x353.jpg" },
    { name: "Minecraft", id: "minecraft", image: "/image.png" }
];

export const COMMUNIST_WORKS = [
    {
        name: "The Communist Manifesto",
        id: "manifesto",
        image: "https://www.intpubnyc.com/wp-content/uploads/2016/07/91zdHwFmpRL-768x1158.jpg",
        author: "Karl Marx & Friedrich Engels"
    },
    {
        name: "Das Kapital",
        id: "kapital",
        image: "https://m.media-amazon.com/images/I/61YdB3iO9dL._SY466_.jpg",
        author: "Karl Marx"
    },
    {
        name: "State and Revolution",
        id: "staterev",
        image: "https://m.media-amazon.com/images/I/61vi9CW6cWL._SL1360_.jpg",
        author: "Vladimir Lenin"
    },
    {
        name: "What Is to Be Done?",
        id: "whatis",
        image: "https://m.media-amazon.com/images/I/61ynAWXEHVL._SY466_.jpg",
        author: "Vladimir Lenin"
    }
];

export const FEATURED_PROJECTS = [
    {
        title: "PulsePair",
        category: "Mobile App · Play Store",
        desc: "Real-time couple connection app with live heartbeat sync and shared moments.",
        tags: ["Flutter", "WebSockets", "Google Play"],
        liveUrl: "https://pulsepair.mintoweb.com",
        githubUrl: "https://github.com/Soap612",
        stats: "Live on Play Store",
    },
    {
        title: "Kandawala Gems",
        category: "Luxury E-Commerce",
        desc: "Digital storefront for handcrafted Sri Lankan precious gems and custom jewelry.",
        tags: ["Next.js", "TailwindCSS", "E-Commerce"],
        liveUrl: "https://kandawala.com",
        githubUrl: "https://github.com/Soap612",
        stats: "Client Store",
    },
    {
        title: "Pothpath",
        category: "Open eLibrary",
        desc: "Curated digital library for instant indexing, search, and reading.",
        tags: ["Next.js", "Supabase", "TailwindCSS"],
        liveUrl: "https://pothpath.site",
        githubUrl: "https://github.com/Soap612",
        stats: "Production",
    },
    {
        title: "Minipura Cabs",
        category: "Ride Booking",
        desc: "Cab reservation platform with automated fare calculation and driver routing.",
        tags: ["Next.js", "Booking Engine"],
        liveUrl: "https://cabs.soapgg.site",
        githubUrl: "https://github.com/Soap612",
        stats: "Client Platform",
    },
    {
        title: "Marxist University",
        category: "Archive Portal",
        desc: "Educational literature archive and theory publishing platform.",
        tags: ["Next.js", "React", "CMS"],
        liveUrl: "https://marxistuni.org",
        githubUrl: "https://github.com/Soap612",
        stats: "Live Portal",
    },
    {
        title: "Minto Web",
        category: "Web Agency",
        desc: "Commercial digital solutions and high-performance client web apps.",
        tags: ["Next.js", "React", "TailwindCSS"],
        liveUrl: "https://www.mintoweb.com/projects",
        githubUrl: "https://github.com/Soap612",
        stats: "Agency Platform",
    },
];
