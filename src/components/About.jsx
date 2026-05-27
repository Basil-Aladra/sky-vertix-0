import React, { useEffect, useRef } from 'react';
import { motion, animate, useInView } from 'framer-motion';

const stats = [
    { label: 'Projects Completed', value: 150, suffix: '+' },
    { label: 'Happy Clients', value: 80, suffix: '+' },
    { label: 'Years Experience', value: 10, suffix: '+' },
    { label: 'Success Rate', value: 99, suffix: '%' },
];

// Reusable Counter component that triggers when scrolling into view
const Counter = ({ value, suffix = '', duration = 2.5 }) => {
    const ref = useRef(null);
    // useInView hook from Framer Motion to detect when the element enters the viewport
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    useEffect(() => {
        if (isInView) {
            // animate() function interpolates values from 0 to target value
            const controls = animate(0, value, {
                duration: duration,
                ease: "easeOut",
                onUpdate(val) {
                    if (ref.current) {
                        // Update the textContent imperatively for performance
                        ref.current.textContent = Math.round(val) + suffix;
                    }
                }
            });
            return () => controls.stop();
        }
    }, [isInView, value, duration, suffix]);

    return <span ref={ref} className="text-4xl lg:text-5xl font-display font-bold text-white mb-2 block">0{suffix}</span>;
};

const About = () => {
    return (
        <section id="about" className="py-32 relative overflow-hidden bg-[#050816]">
            {/* Background elements to ensure "Enterprise-grade" spacious feel */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[150px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">
                    {/* Left Side: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-8">
                            <span className="text-primary font-semibold text-sm tracking-widest uppercase">About Sky Vertix</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-8 leading-tight">
                            Pioneering the Future of <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Digital Excellence</span>
                        </h2>

                        <p className="text-gray-400 text-lg mb-12 leading-relaxed max-w-xl">
                            Sky Vertix is your strategic partner in digital evolution. We blend creative vision with enterprise-grade technical precision to build software solutions that are secure, scalable, and built to inspire.
                        </p>

                        {/* Responsive 2x2 Stats Grid with hover animations */}
                        <div className="grid grid-cols-2 gap-6 sm:gap-8 mb-12">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.15, duration: 0.6 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -5, scale: 1.02 }}
                                    className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-primary/40 transition-colors duration-300 group shadow-lg"
                                >
                                    <Counter value={stat.value} suffix={stat.suffix} />
                                    <div className="w-10 h-1 bg-gradient-to-r from-primary to-secondary mb-4 rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
                                    <p className="text-gray-500 font-medium uppercase tracking-wide text-xs sm:text-sm">{stat.label}</p>
                                </motion.div>
                            ))}
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn-primary"
                        >
                            Discover Our Process
                        </motion.button>
                    </motion.div>

                    {/* Right Side: Image with Glassmorphism Trust Badge */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="relative lg:pl-10 mt-12 lg:mt-0"
                    >
                        <div className="relative z-10 aspect-[4/5] sm:aspect-square rounded-[2rem] overflow-hidden border border-white/10 group shadow-2xl">
                            {/* Subtle overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E27] via-transparent to-transparent opacity-80 z-10 mix-blend-multiply pointer-events-none"></div>
                            
                            <img
                                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                                alt="Sky Vertix Modern Workspace"
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                            />

                            {/* Trust Badge - Glassmorphism Overlay */}
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4, duration: 0.6 }}
                                viewport={{ once: true }}
                                className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-auto z-20"
                            >
                                <div className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-2xl shadow-xl transform group-hover:-translate-y-2 transition-transform duration-500 max-w-sm">
                                    <div className="flex items-center gap-5">
                                        <div className="w-14 h-14 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 flex-shrink-0">
                                            <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h5 className="font-bold text-white text-lg tracking-wide">ISO Certified</h5>
                                            <p className="text-sm text-gray-300 mt-1">Enterprise-grade quality &amp; security standards</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Aesthetic decorative glow */}
                        <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -z-10 animate-pulse"></div>
                        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-secondary/20 rounded-full blur-[80px] -z-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
