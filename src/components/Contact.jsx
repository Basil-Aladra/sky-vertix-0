import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight, MessageSquare, Check, Copy } from 'lucide-react';

const CopyCard = ({ item }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = (e) => {
        // Prevent default link behavior if they just want to copy
        e.preventDefault();
        if (item.copyValue) {
            navigator.clipboard.writeText(item.copyValue);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <a 
            href={item.href} 
            onClick={item.copyValue ? handleCopy : undefined}
            className="flex items-center justify-between group p-6 rounded-3xl bg-[#0A0E27]/60 backdrop-blur-md border border-white/5 hover:border-primary/40 hover:bg-[#0A0E27]/80 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-[0_0_30px_rgba(0,102,255,0.1)] relative overflow-hidden"
        >
            <div className="flex items-center gap-6 relative z-10">
                <div className="w-14 h-14 bg-white/[0.03] border border-white/10 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-primary/20 group-hover:text-primary group-hover:border-primary/30 transition-all duration-300 shadow-inner">
                    {React.cloneElement(item.icon, { size: 24, strokeWidth: 1.5 })}
                </div>
                <div>
                    <h4 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-1">{item.label}</h4>
                    <span className="text-lg md:text-xl font-bold text-white group-hover:text-primary transition-colors duration-300">{item.val}</span>
                </div>
            </div>
            
            {item.copyValue && (
                <div className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center bg-white/5 opacity-0 group-hover:opacity-100 transition-all duration-300 text-gray-400 group-hover:text-white">
                    {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
                </div>
            )}
        </a>
    );
};

const Contact = () => {
    return (
        <section id="contact" className="py-32 bg-[#03050D] relative overflow-hidden">
            {/* Subtle background glow */}
            <div className="absolute top-1/2 left-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    
                    {/* Left: Contact Info & Socials */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8">
                            <span className="text-gray-300 font-bold text-sm tracking-widest uppercase">Get In Touch</span>
                        </div>
                        
                        <h2 className="text-4xl md:text-6xl font-bold mb-8 font-display tracking-tight text-white leading-tight">
                            Let's Build the <br/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Future Together</span>
                        </h2>
                        
                        <p className="text-gray-400 text-lg mb-12 leading-relaxed max-w-lg">
                            Whether you have a specific project in mind or want to explore possibilities, our engineering team is ready to consult on your next big move.
                        </p>

                        <div className="grid gap-5">
                            {[
                                { icon: <Mail />, label: 'Email Our Desk (Click to Copy)', val: 'skyvertix2025@proton.me', href: '#', copyValue: 'skyvertix2025@proton.me' },
                                { icon: <Phone />, label: 'Direct Line (Click to Copy)', val: '+972 56-860-0694', href: '#', copyValue: '+972568600694' },
                                { icon: <MapPin />, label: 'Headquarters', val: 'Palestine', href: '#', copyValue: null },
                            ].map((item, i) => (
                                <CopyCard key={i} item={item} />
                            ))}
                        </div>

                        <div className="mt-10 flex flex-wrap gap-4">
                            <a href="https://wa.me/972568600694" target="_blank" rel="noreferrer" className="bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-[#25D366] hover:text-white transition-all duration-300 shadow-lg hover:shadow-[#25D366]/20 group">
                                <MessageSquare className="group-hover:-scale-x-100 transition-transform duration-300" /> Chat on WhatsApp
                            </a>
                        </div>
                    </motion.div>

                    {/* Right: Modern Input Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="bg-[#0A0E27]/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 relative shadow-2xl"
                    >
                        {/* Form aesthetic top border */}
                        <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

                        <h3 className="text-2xl font-bold text-white font-display mb-8">Request a Consultation</h3>

                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                {/* Floating Label Input: Full Name */}
                                <div className="relative group">
                                    <input 
                                        type="text" 
                                        id="name" 
                                        className="block px-6 pb-4 pt-7 w-full text-base text-white bg-white/[0.02] rounded-2xl border border-white/10 appearance-none focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary peer transition-all shadow-inner group-hover:border-white/20" 
                                        placeholder=" " 
                                        required
                                    />
                                    <label htmlFor="name" className="absolute text-sm text-gray-500 duration-300 transform -translate-y-2 scale-75 top-5 z-10 origin-[0] left-6 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-2 peer-focus:text-primary pointer-events-none font-medium uppercase tracking-wider">
                                        Full Name
                                    </label>
                                </div>
                                
                                {/* Floating Label Input: Work Email */}
                                <div className="relative group">
                                    <input 
                                        type="email" 
                                        id="email" 
                                        className="block px-6 pb-4 pt-7 w-full text-base text-white bg-white/[0.02] rounded-2xl border border-white/10 appearance-none focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary peer transition-all shadow-inner group-hover:border-white/20" 
                                        placeholder=" " 
                                        required
                                    />
                                    <label htmlFor="email" className="absolute text-sm text-gray-500 duration-300 transform -translate-y-2 scale-75 top-5 z-10 origin-[0] left-6 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-2 peer-focus:text-primary pointer-events-none font-medium uppercase tracking-wider">
                                        Work Email
                                    </label>
                                </div>
                            </div>
                            
                            {/* Floating Label Input: Subject */}
                            <div className="relative group">
                                <input 
                                    type="text" 
                                    id="subject" 
                                    className="block px-6 pb-4 pt-7 w-full text-base text-white bg-white/[0.02] rounded-2xl border border-white/10 appearance-none focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary peer transition-all shadow-inner group-hover:border-white/20" 
                                    placeholder=" " 
                                    required
                                />
                                <label htmlFor="subject" className="absolute text-sm text-gray-500 duration-300 transform -translate-y-2 scale-75 top-5 z-10 origin-[0] left-6 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-2 peer-focus:text-primary pointer-events-none font-medium uppercase tracking-wider">
                                    Subject / Inquiry
                                </label>
                            </div>
                            
                            {/* Floating Label Textarea: Project Details */}
                            <div className="relative group">
                                <textarea 
                                    id="message" 
                                    rows="5"
                                    className="block px-6 pb-4 pt-7 w-full text-base text-white bg-white/[0.02] rounded-2xl border border-white/10 appearance-none focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary peer transition-all resize-none shadow-inner group-hover:border-white/20" 
                                    placeholder=" " 
                                    required
                                ></textarea>
                                <label htmlFor="message" className="absolute text-sm text-gray-500 duration-300 transform -translate-y-2 scale-75 top-5 z-10 origin-[0] left-6 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-2 peer-focus:text-primary pointer-events-none font-medium uppercase tracking-wider">
                                    Project Details
                                </label>
                            </div>
                            
                            {/* Animated Submit Button */}
                            <button 
                                type="button" 
                                className="group relative w-full py-5 text-lg font-bold rounded-2xl bg-primary text-white overflow-hidden shadow-[0_0_20px_rgba(0,102,255,0.3)] hover:shadow-[0_0_40px_rgba(0,102,255,0.5)] transition-all duration-500 mt-4 border border-blue-400/50"
                            >
                                {/* Button Hover Gradient/Shine */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] group-hover:animate-[shimmer_1.5s_infinite] skew-x-12"></div>
                                
                                <span className="relative z-10 flex items-center justify-center gap-3 tracking-wide">
                                    Initiate Project <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform duration-300" />
                                </span>
                            </button>

                            {/* Trust Signal */}
                            <p className="text-center text-xs text-gray-500 mt-4 flex items-center justify-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                Secure & Confidential. We respect your privacy.
                            </p>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
