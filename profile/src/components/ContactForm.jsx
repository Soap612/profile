import React, { useState, useRef } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Loader2, Phone } from 'lucide-react';
import emailjs from '@emailjs/browser';

// ─── EmailJS credentials ───────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID = 'service_rz6p3zv';
const EMAILJS_TEMPLATE_ID = 'template_87fqoxd';
const EMAILJS_PUBLIC_KEY = 'YYWImzuwWzD0rcxns';
// ──────────────────────────────────────────────────────────────────────────────

const ContactForm = ({ isComradeMode }) => {
    const formRef = useRef(null);
    const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
    const [contactType, setContactType] = useState('whatsapp'); // 'email' | 'whatsapp'
    const [formData, setFormData] = useState({ from_name: '', from_email: '', message: '' });

    const btnBg = isComradeMode
        ? 'bg-red-700 hover:bg-red-600 text-white'
        : 'bg-zinc-100 hover:bg-white text-zinc-900 font-semibold';

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (status === 'sending') return;

        setStatus('sending');
        try {
            await emailjs.sendForm(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                formRef.current,
                EMAILJS_PUBLIC_KEY
            );
            setStatus('success');
            setFormData({ from_name: '', from_email: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000);
        } catch (err) {
            console.error('EmailJS error:', err);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
        }
    };

    const isEmail = contactType === 'email';

    return (
        <div className="flex flex-col md:flex-row gap-6">
            {/* Left: Info */}
            <div className="flex-1 flex flex-col justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Mail className="text-zinc-400" size={18} />
                        <h3 className="text-base font-bold text-zinc-100">
                            {isComradeMode ? 'Dispatch' : 'Contact'}
                        </h3>
                    </div>
                    <p className="text-zinc-400 text-xs leading-relaxed mb-5">
                        Available for freelance engineering, consulting, and system diagnostics.
                    </p>

                    <div className="space-y-2">
                        <a
                            href="mailto:methmikamanipura@gmail.com"
                            className="flex items-center gap-2.5 text-zinc-300 p-2.5 rounded-xl bg-zinc-900/40 border border-white/[0.06] hover:border-white/[0.15] transition-colors"
                        >
                            <Mail size={14} className="text-zinc-400" />
                            <span className="font-mono text-xs text-zinc-200 truncate">methmikamanipura@gmail.com</span>
                        </a>

                        <div className="flex items-center gap-2.5 text-zinc-300 p-2.5 rounded-xl bg-zinc-900/40 border border-white/[0.06]">
                            <MapPin size={14} className="text-zinc-400" />
                            <span className="font-mono text-xs text-zinc-200 truncate">Dehiwala, Sri Lanka</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Form */}
            <div className="flex-1 bg-zinc-900/40 rounded-2xl p-6 border border-white/[0.06]">
                {status === 'success' ? (
                    <div className="flex flex-col items-center justify-center h-full gap-3 py-8 text-center">
                        <CheckCircle2 size={40} className="text-emerald-400" />
                        <p className="text-zinc-100 font-bold text-base">Message Sent</p>
                        <p className="text-zinc-400 text-xs max-w-xs">Thanks for reaching out. I'll get back to you shortly.</p>
                    </div>
                ) : status === 'error' ? (
                    <div className="flex flex-col items-center justify-center h-full gap-3 py-8 text-center">
                        <AlertCircle size={40} className="text-red-400" />
                        <p className="text-zinc-100 font-bold text-base">Message Failed to Send</p>
                        <p className="text-zinc-400 text-xs">Please reach out directly to methmikamanipura@gmail.com</p>
                        <button
                            type="button"
                            onClick={() => setStatus('idle')}
                            className="mt-2 text-xs text-zinc-400 underline hover:text-white"
                        >
                            Try again
                        </button>
                    </div>
                ) : (
                    <form ref={formRef} className="space-y-4" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Name */}
                            <div className="space-y-1.5">
                                <label className="text-xs text-zinc-400 font-medium">Name</label>
                                <input
                                    type="text"
                                    name="from_name"
                                    required
                                    value={formData.from_name}
                                    onChange={handleChange}
                                    className="w-full bg-zinc-950/60 border border-white/[0.08] focus:border-white/[0.25] rounded-xl px-3.5 py-2 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none transition-colors"
                                    placeholder="Your Name"
                                />
                            </div>

                            {/* Email / WhatsApp toggle field */}
                            <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                    <label className="text-xs text-zinc-400 font-medium">Return Contact</label>
                                    <div className="flex items-center gap-1">
                                        <button
                                            type="button"
                                            onClick={() => setContactType('whatsapp')}
                                            className={`text-[10px] font-mono px-2 py-0.5 rounded transition-all ${
                                                !isEmail
                                                    ? 'bg-zinc-800 text-emerald-400 border border-white/[0.1]'
                                                    : 'text-zinc-500 hover:text-zinc-400'
                                            }`}
                                        >
                                            WhatsApp
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setContactType('email')}
                                            className={`text-[10px] font-mono px-2 py-0.5 rounded transition-all ${
                                                isEmail
                                                    ? 'bg-zinc-800 text-indigo-300 border border-white/[0.1]'
                                                    : 'text-zinc-500 hover:text-zinc-400'
                                            }`}
                                        >
                                            Email
                                        </button>
                                    </div>
                                </div>

                                {isEmail ? (
                                    <input
                                        key="email-input"
                                        type="email"
                                        name="from_email"
                                        required
                                        value={formData.from_email}
                                        onChange={handleChange}
                                        className="w-full bg-zinc-950/60 border border-white/[0.08] focus:border-white/[0.25] rounded-xl px-3.5 py-2 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none transition-colors"
                                        placeholder="john@example.com"
                                    />
                                ) : (
                                    <input
                                        key="whatsapp-input"
                                        type="tel"
                                        name="from_email"
                                        required
                                        value={formData.from_email}
                                        onChange={handleChange}
                                        className="w-full bg-zinc-950/60 border border-white/[0.08] focus:border-white/[0.25] rounded-xl px-3.5 py-2 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none transition-colors"
                                        placeholder="+94 76 123 4567"
                                    />
                                )}
                            </div>
                        </div>

                        <input type="hidden" name="contact_type" value={contactType === 'email' ? 'Email' : 'WhatsApp'} />

                        <div className="space-y-1.5">
                            <label className="text-xs text-zinc-400 font-medium">Message</label>
                            <textarea
                                name="message"
                                required
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full bg-zinc-950/60 border border-white/[0.08] focus:border-white/[0.25] rounded-xl px-3.5 py-2 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none transition-colors resize-none h-28"
                                placeholder="Describe your project, question, or repair requirements..."
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            className={`w-full ${btnBg} py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 text-xs font-mono tracking-wider uppercase disabled:opacity-50`}
                        >
                            {status === 'sending' ? (
                                <>
                                    <Loader2 size={14} className="animate-spin" />
                                    Transmitting...
                                </>
                            ) : (
                                <>
                                    <Send size={14} />
                                    Send Message
                                </>
                            )}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default ContactForm;
