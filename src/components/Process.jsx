import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const steps = [
    {
        title: 'Discovery & Strategy',
        desc: 'We conduct deep dives into your business logic and market landscape to define a resilient roadmap.',
        number: '01',
        tags: ['Analysis', 'Context', 'Roadmap']
    },
    {
        title: 'Architectural Prototyping',
        desc: 'Before code, we build interactive skeletons to validate user flows and technical feasibility.',
        number: '02',
        tags: ['UI/UX', 'Wireframes', 'Logic']
    },
    {
        title: 'Agile Implementation',
        desc: 'Sprint-based development using the latest tech stack to ensure flexibility, speed, and clean code.',
        number: '03',
        tags: ['React', 'Microservices', 'Engineering']
    },
    {
        title: 'Optimization & Launch',
        desc: 'Comprehensive security audits, performance tuning, and automated CI/CD deployment.',
        number: '04',
        tags: ['QA', 'SecOps', 'DevOps']
    }
];

const Process = () => {
    const containerRef = useRef(null);
    
    // Track scroll progress relative to the timeline container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"] // Starts animating when top of container hits center of viewport
    });

    // Map scroll progress (0 to 1) to a height percentage (0% to 100%)
    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section id="process" className="py-32 relative bg-[#050816] overflow-hidden">
            <div className="container mx-auto px-6">
                
                {/* Header */}
                <div className="text-center mb-24 max-w-2xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-4"
                    >
                        Our Approach
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-display tracking-tight text-white">
                        The Systematic <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600">Journey</span>
                    </h2>
                    <p className="text-gray-400 text-lg">A refined, four-step methodology for delivering enterprise-grade software with precision.</p>
                </div>

                {/* Timeline Container */}
                <div ref={containerRef} className="relative max-w-5xl mx-auto">
                    
                    {/* Static Background Line (Faded) */}
                    <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/5 rounded-full"></div>
                    
                    {/* Animated Drawing Line (Foreground) */}
                    <motion.div 
                        className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 top-0 w-[2px] bg-gradient-to-b from-primary via-secondary to-[#050816] origin-top rounded-full z-0"
                        style={{ height: lineHeight }}
                    ></motion.div>

                    <div className="space-y-16 md:space-y-32">
                        {steps.map((step, index) => (
                            <div key={index} className="relative flex flex-col md:flex-row items-center justify-between w-full">
                                
                                {/* Timeline Dot */}
                                <div className="absolute left-6 md:left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full bg-[#0A0E27] border-2 border-primary z-10 shadow-[0_0_15px_rgba(0,102,255,0.5)]">
                                    <motion.div 
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        transition={{ delay: 0.3, duration: 0.5 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        className="absolute inset-0 bg-primary rounded-full blur-[4px] opacity-60"
                                    ></motion.div>
                                </div>

                                {/* Step Content (Card) */}
                                <div className={`w-full md:w-5/12 pl-16 md:pl-0 ${index % 2 === 0 ? 'md:pr-16 md:text-right md:ml-0' : 'md:pl-16 md:ml-auto md:text-left'}`}>
                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.7, ease: "easeOut" }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        className="bg-[#0A0E27]/40 backdrop-blur-md border border-white/5 hover:border-white/10 transition-colors duration-300 p-8 rounded-3xl shadow-xl group relative overflow-hidden"
                                    >
                                        {/* Subtle background glow inside card on hover */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                                        {/* Pill-shaped Tags */}
                                        <div className={`flex flex-wrap gap-2 mb-6 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                                            {step.tags.map(tag => (
                                                <span key={tag} className="text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-white/[0.03] text-gray-400 border border-white/10 group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/20 transition-colors duration-300">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                        
                                        {/* Card Title & Number */}
                                        <div className={`flex items-center gap-4 mb-4 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                            <span className="text-4xl font-display font-bold text-white/5 group-hover:text-white/10 transition-colors duration-300">{step.number}</span>
                                            <h3 className="text-2xl font-bold font-display text-white">{step.title}</h3>
                                        </div>
                                        
                                        <p className="text-gray-400 leading-relaxed text-base group-hover:text-gray-300 transition-colors duration-300">
                                            {step.desc}
                                        </p>
                                    </motion.div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
