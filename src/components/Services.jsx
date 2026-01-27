import React from 'react';
import { motion } from 'framer-motion';
import { Code, Globe, Smartphone, Cloud, PenTool, BarChart, ChevronRight } from 'lucide-react';

const services = [
    {
        title: 'Custom Software',
        desc: 'Bespoke architectures engineered for performance, reliability, and enterprise scale.',
        icon: <Code />,
        color: 'from-blue-500 to-cyan-500'
    },
    {
        title: 'Digital Ecosystems',
        desc: 'Interconnected web experiences that bridge the gap between users and technology.',
        icon: <Globe />,
        color: 'from-emerald-500 to-teal-500'
    },
    {
        title: 'Mobile Architecture',
        desc: 'Frictionless cross-platform applications with native-grade performance and feel.',
        icon: <Smartphone />,
        color: 'from-violet-500 to-purple-500'
    },
    {
        title: 'Cloud Intelligence',
        desc: 'Scaling infrastructure through automated CI/CD and secure cloud optimization.',
        icon: <Cloud />,
        color: 'from-blue-600 to-indigo-600'
    },
    {
        title: 'Product Design',
        desc: 'Psychology-driven UI/UX that prioritizes user flow and aesthetic impact.',
        icon: <PenTool />,
        color: 'from-orange-500 to-rose-500'
    },
    {
        title: 'Technical Strategy',
        desc: 'Future-proofing your business through expert technical roadmaps.',
        icon: <BarChart />,
        color: 'from-cyan-500 to-blue-500'
    },
];

const Services = () => {
    return (
        <section id="services" className="py-32 bg-[#070B1D]/50 relative overflow-hidden">
            {/* Background patterns */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-primary font-bold tracking-widest uppercase text-sm mb-4"
                    >
                        Capabilities
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-8 font-display"
                    >
                        Engineering the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Invisible Complexity</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-gray-400 text-lg md:text-xl"
                    >
                        We don't just build software; we architect solutions that handle the complexity of the modern digital landscape.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -10 }}
                            className="glass-card group relative overflow-hidden flex flex-col h-full"
                        >
                            {/* Card Color Accent Top */}
                            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.color} opacity-30 group-hover:opacity-100 transition-opacity duration-500`}></div>

                            <div className="mb-8 w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center transform group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300 text-primary">
                                {React.cloneElement(service.icon, { size: 28, strokeWidth: 1.5 })}
                            </div>

                            <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors font-display">{service.title}</h3>

                            <p className="text-gray-400 leading-relaxed text-base mb-8 flex-grow">
                                {service.desc}
                            </p>

                            <div className="flex items-center gap-2 text-sm font-bold text-gray-400 group-hover:text-white transition-colors cursor-pointer">
                                Learn More <ChevronRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                            </div>

                            {/* Decorative side gradient */}
                            <div className={`absolute -right-10 -bottom-10 w-32 h-32 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 rounded-full blur-2xl transition-opacity duration-500`}></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
