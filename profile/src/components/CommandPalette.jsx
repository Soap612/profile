import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  Copy,
  Download,
  Gamepad2,
  Mail,
  ExternalLink,
  Code,
  Sparkles,
  X,
  Check
} from 'lucide-react';

export default function CommandPalette({
  isOpen,
  onClose,
  onToggleComradeMode,
  isComradeMode,
}) {
  const [query, setQuery] = useState('');
  const [copiedText, setCopiedText] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setCopiedText(null);
    }
  }, [isOpen]);

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const scrollTo = (id) => {
    onClose();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const actions = [
    {
      category: 'Navigation',
      items: [
        {
          id: 'nav-stack',
          title: 'Jump to Tech Stack',
          icon: Code,
          action: () => scrollTo('stack-section'),
        },
        {
          id: 'nav-projects',
          title: 'Jump to Featured & Repositories',
          icon: ArrowRight,
          action: () => scrollTo('projects-section'),
        },
        {
          id: 'nav-services',
          title: 'Jump to Services & Capabilities',
          icon: ArrowRight,
          action: () => scrollTo('services-section'),
        },
        {
          id: 'nav-contact',
          title: 'Jump to Contact Dispatch',
          icon: Mail,
          action: () => scrollTo('contact-section'),
        },
      ],
    },
    {
      category: 'Quick Copy',
      items: [
        {
          id: 'copy-email',
          title: 'Copy Email Address',
          subtitle: 'methmikamanipura@gmail.com',
          icon: Copy,
          action: () => copyToClipboard('methmikamanipura@gmail.com', 'Email copied!'),
        },
        {
          id: 'copy-phone',
          title: 'Copy Phone / WhatsApp',
          subtitle: '+94 76 706 7892',
          icon: Copy,
          action: () => copyToClipboard('+94767067892', 'Phone copied!'),
        },
      ],
    },
    {
      category: 'Live Projects & Links',
      items: [
        {
          id: 'open-pulsepair',
          title: 'Open PulsePair Platform',
          subtitle: 'pulsepair.mintoweb.com',
          icon: ExternalLink,
          action: () => {
            window.open('https://pulsepair.mintoweb.com', '_blank');
            onClose();
          },
        },
        {
          id: 'open-minto',
          title: 'Open Minto Web Client Portfolio',
          subtitle: 'mintoweb.com/projects',
          icon: ExternalLink,
          action: () => {
            window.open('https://www.mintoweb.com/projects', '_blank');
            onClose();
          },
        },
        {
          id: 'dl-cv',
          title: 'Download Curriculum Vitae (PDF)',
          icon: Download,
          action: () => {
            const a = document.createElement('a');
            a.href = '/cv.pdf';
            a.download = 'Methmika_Manipura_CV.pdf';
            a.click();
            onClose();
          },
        },
        {
          id: 'open-github',
          title: 'Open GitHub Profile',
          subtitle: 'github.com/Soap612',
          icon: ExternalLink,
          action: () => {
            window.open('https://github.com/Soap612', '_blank');
            onClose();
          },
        },
        {
          id: 'toggle-comrade',
          title: isComradeMode ? 'Deactivate Comrade Mode' : 'Toggle Comrade Mode (Soviet Protocol)',
          icon: Sparkles,
          action: () => {
            onToggleComradeMode();
            onClose();
          },
        },
      ],
    },
  ];

  const filteredCategories = actions
    .map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          (item.subtitle && item.subtitle.toLowerCase().includes(query.toLowerCase()))
      ),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-lg bg-zinc-950 rounded-2xl border border-white/[0.1] shadow-2xl overflow-hidden flex flex-col max-h-[75vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Search Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
              <Search size={16} className="text-zinc-500 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search sections..."
                className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none font-mono"
              />
              {copiedText && (
                <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 shrink-0 bg-emerald-500/10 px-2 py-0.5 rounded">
                  <Check size={12} /> {copiedText}
                </span>
              )}
              <button
                onClick={onClose}
                className="p-1 rounded text-zinc-500 hover:text-zinc-300 transition-colors"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            {/* Command List */}
            <div className="overflow-y-auto p-2 space-y-3 flex-1">
              {filteredCategories.length === 0 ? (
                <div className="p-8 text-center text-xs font-mono text-zinc-500">
                  No matching commands found.
                </div>
              ) : (
                filteredCategories.map((group, groupIdx) => (
                  <div key={groupIdx}>
                    <div className="px-3 py-1 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                      {group.category}
                    </div>
                    <div className="space-y-0.5 mt-1">
                      {group.items.map((item) => (
                        <button
                          key={item.id}
                          onClick={item.action}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-zinc-900/80 transition-all text-xs text-zinc-300 hover:text-white group"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <item.icon size={14} className="text-zinc-500 group-hover:text-zinc-200 shrink-0" />
                            <div className="truncate">
                              <span className="font-medium">{item.title}</span>
                              {item.subtitle && (
                                <span className="ml-2 text-[11px] font-mono text-zinc-500">
                                  {item.subtitle}
                                </span>
                              )}
                            </div>
                          </div>
                          <ArrowRight size={12} className="text-zinc-600 group-hover:text-zinc-300 opacity-0 group-hover:opacity-100 transition-all shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer tips */}
            <div className="px-4 py-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-500 bg-zinc-900/30">
              <span>Navigation &amp; Actions</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
