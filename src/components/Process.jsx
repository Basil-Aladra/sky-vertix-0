import React from 'react';
import { motion } from 'framer-motion';

const steps = [
    {
        title: 'Discovery & Strategic Planning',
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
        desc: 'Sprint-based development using the latest tech stack to ensure flexibility and speed.',
        number: '03',
        tags: ['React', 'Microservices', 'Clean Code']
    },
    {
        title: 'Rigorous Optimization',
        desc: 'Comprehensive security audits and performance tuning for sub-second responses.',
        number: '04',
        tags: ['QA', 'SecOps', 'Perf']
    },
    {
        title: 'Automated Deployment',
        desc: 'Seamless transition to production with robust CI/CD pipelines and monitoring.',
        number: '05',
        tags: ['Docker', 'AWS', 'Monitoring']
    },
    {
        title: 'Continuous Evolution',
        desc: 'Post-launch support and iterative updates to keep your product ahead of the curve.',
        number: '06',
        tags: ['Analytics', 'Scaling', 'Support']
    },
];

const Process = () => {
    return (
        <section id="process" className="py-32 relative bg-[#050816]">
            <div className="container mx-auto px-6">
                <div className="text-center mb-24 max-w-2xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-secondary font-bold tracking-[0.3em] uppercase text-xs mb-4"
                    >
                        Our Approach
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display underline-gradient">The <span className="text-secondary">Execution</span> Engine</h2>
                    <p className="text-gray-400 text-lg">A systematic methodology refined through years of delivering enterprise-grade software.</p>
                </div>

                <div className="relative">
                    {/* Central Line */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-primary via-secondary to-transparent hidden md:block opacity-20"></div>

                    <div className="space-y-32">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                viewport={{ once: true, margin: "-100px" }}
                                className={`flex flex-col md:flex-row items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                {/* Number Orb */}
                                <div className="md:w-1/2 flex justify-center relative">
                                    <div className="w-24 h-24 bg-dark border border-white/10 rounded-2xl flex items-center justify-center text-3xl font-bold text-white shadow-[0_0_50px_rgba(0,102,255,0.15)] relative z-10 overflow-hidden group">
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary translate-y-full group-hover:translate-y-0 transition-transform duration-500 opacity-20"></div>
                                        <span className="relative z-10">{step.number}</span>
                                    </div>
                                    {/* Connector Line Dot */}
                                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full blur-sm hidden md:block"></div>
                                </div>

                                <div className={`md:w-1/2 mt-12 md:mt-0 ${index % 2 === 0 ? 'md:pl-20' : 'md:pr-20'} text-center md:text-left`}>
                                    <div className="flex flex-wrap gap-2 mb-4 justify-center md:justify-start">
                                        {step.tags.map(tag => (
                                            <span key={tag} className="text-[10px] uppercase font-bold tracking-tighter px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-500">{tag}</span>
                                        ))}
                                    </div>
                                    <h3 className="text-3xl font-bold mb-5 font-display text-white">{step.title}</h3>
                                    <p className="text-gray-400 leading-relaxed text-lg mb-6">
                                        {step.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
