import React from 'react';
import { motion } from 'framer-motion';

const stats = [
    { label: 'Projects Completed', value: '150+' },
    { label: 'Happy Clients', value: '80+' },
    { label: 'Years Experience', value: '10+' },
    { label: 'Success Rate', value: '99%' },
];

const About = () => {
    return (
        <section id="about" className="py-32 relative overflow-hidden bg-[#050816]">
            {/* Decorative Orbs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
                            <span className="text-primary font-bold text-sm tracking-widest uppercase">About Sky Vertix</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-8 leading-[1.1]">
                            Pioneering the Future of <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Digital Excellence</span>
                        </h2>

                        <p className="text-gray-400 text-lg md:text-xl mb-8 leading-relaxed max-w-xl">
                            Sky Vertix is not just a technology provider; we are your strategic partner in digital evolution. We blend creative vision with technical precision to build systems that don't just work—they inspire.
                        </p>

                        <div className="grid grid-cols-2 gap-10 mb-12">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <h4 className="text-4xl font-bold text-white mb-2">{stat.value}</h4>
                                    <div className="w-8 h-1 bg-gradient-to-r from-primary to-secondary mb-3 rounded-full"></div>
                                    <p className="text-gray-500 font-medium uppercase tracking-wide text-sm">{stat.label}</p>
                                </motion.div>
                            ))}
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn-primary"
                        >
                            Learn Our Story
                        </motion.button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative z-10 aspect-square rounded-[2rem] overflow-hidden border border-white/10 group shadow-2xl">
                            <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60 z-10"></div>
                            <img
                                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                alt="Sky Vertix Innovation Hub"
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />

                            {/* Floating Glass UI Card */}
                            <div className="absolute bottom-8 left-8 right-8 z-20 glass-card !p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-white">ISO Certified Quality</h5>
                                        <p className="text-sm text-gray-400">Guaranteed excellence in software</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Background elements */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-[60px] animate-pulse"></div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/20 rounded-full blur-[60px] animate-pulse"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
