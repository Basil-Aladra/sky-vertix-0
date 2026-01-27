import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-32 bg-[#070B1D]/50 relative">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-24 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="text-primary font-bold tracking-widest uppercase text-xs mb-4">Get In Touch</div>
                        <h2 className="text-4xl md:text-6xl font-bold mb-8 font-display">Let's Build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Future</span> Together</h2>
                        <p className="text-gray-400 text-lg md:text-xl mb-12 leading-relaxed">
                            Whether you have a specific project in mind or just want to explore possibilities, our engineering team is ready to consult on your next big move.
                        </p>

                        <div className="grid gap-6">
                            {[
                                { icon: <Mail />, label: 'Email Our Desk', val: 'skyvertix2025@proton.me', href: 'mailto:skyvertix2025@proton.me' },
                                { icon: <Phone />, label: 'Direct Line', val: '+972 56-860-0694', href: 'tel:+972568600694' },
                                { icon: <MapPin />, label: 'Headquarters', val: 'Palestine', href: '#' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-6 group p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-primary/20 transition-all duration-300">
                                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                        {React.cloneElement(item.icon, { size: 24 })}
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{item.label}</h4>
                                        <a href={item.href} className="text-lg md:text-xl font-bold text-white hover:text-primary transition-all">{item.val}</a>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 flex flex-wrap gap-4">
                            <a href="https://wa.me/972568600694" target="_blank" rel="noreferrer" className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-emerald-500 hover:text-white transition-all group">
                                <MessageSquare className="group-hover:rotate-12 transition-transform" /> Chat on WhatsApp
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="glass-card !p-8 md:!p-12 relative overflow-hidden"
                    >
                        {/* Form decorative background */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none"></div>

                        <form className="space-y-8 relative z-10">
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Full Name</label>
                                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-primary/50 text-white transition-all placeholder:text-gray-700 font-medium" placeholder="John Doe" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Work Email</label>
                                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-primary/50 text-white transition-all placeholder:text-gray-700 font-medium" placeholder="john@company.com" />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Subject</label>
                                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-primary/50 text-white transition-all placeholder:text-gray-700 font-medium" placeholder="Technical Inquiry" />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Brief Brief</label>
                                <textarea rows="5" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-primary/50 text-white transition-all resize-none placeholder:text-gray-700 font-medium" placeholder="Describe your vision or technical requirement..."></textarea>
                            </div>
                            <button type="button" className="btn-primary w-full py-5 text-lg flex items-center justify-center gap-3">
                                Initiate Project <Send size={20} className="transform -rotate-12 group-hover:rotate-0 transition-transform" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
