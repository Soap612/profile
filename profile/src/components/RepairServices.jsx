import React from 'react';
import { motion } from 'framer-motion';
import {
    Wrench,
    Cpu,
    Wifi,
    HardDrive,
    Monitor,
    Battery,
    Package,
    Bug,
    Film,
    Palette
} from 'lucide-react';

const services = [
    { icon: Package, title: "Custom PC Builds", desc: "Part selection, clean cabling, thermal tuning." },
    { icon: Cpu, title: "Hardware Diagnostics", desc: "Component-level VRM, RAM, GPU isolation." },
    { icon: Monitor, title: "Screen Replacement", desc: "Precision laptop panel and display replacement." },
    { icon: Wrench, title: "Laptop Repair", desc: "Chassis restoration, hinges, thermal repaste." },
    { icon: HardDrive, title: "Storage & Recovery", desc: "NVMe upgrades, OS setup, data recovery." },
    { icon: Wifi, title: "Network Setup", desc: "Wi-Fi, router configuration, LAN routing." },
    { icon: Battery, title: "Power & Battery", desc: "Battery replacements and DC jack repair." },
    { icon: Bug, title: "OS Optimization", desc: "Latency tuning, driver fixes, clean installation." },
    { icon: Film, title: "Video Editing", desc: "Editorial cutting, motion graphics, audio sync." },
    { icon: Palette, title: "Photo Grading", desc: "Retouching, color grading, post-processing." }
];

const RepairServices = ({ isComradeMode }) => {
    return (
        <div>
            {/* Minimal Header */}
            <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                    <Wrench className="text-zinc-400" size={16} />
                    <h3 className="text-base font-bold text-zinc-100">
                        {isComradeMode ? 'Cadre Services' : 'Services'}
                    </h3>
                </div>
                <span className="text-[11px] font-mono text-zinc-400">
                    {services.length} Capabilities
                </span>
            </div>

            {/* Service Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {services.map((svc, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 6 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.02, duration: 0.25 }}
                        viewport={{ once: true }}
                        className="p-3.5 rounded-xl bg-zinc-900/40 border border-white/[0.06] hover:border-white/[0.18] hover:bg-zinc-800/40 transition-all duration-200 group flex flex-col justify-between"
                    >
                        <div>
                            <div className="w-7 h-7 rounded-lg bg-zinc-800/60 border border-white/[0.05] flex items-center justify-center mb-2.5 text-zinc-400 group-hover:text-white transition-colors">
                                <svc.icon size={14} />
                            </div>
                            <h4 className="text-xs font-semibold text-zinc-200 mb-1 group-hover:text-white transition-colors">
                                {svc.title}
                            </h4>
                            <p className="text-[10px] text-zinc-400 leading-normal">
                                {svc.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default RepairServices;
