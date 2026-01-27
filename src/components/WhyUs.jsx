import React from 'react';
import { motion } from 'framer-motion';
import { Users, Shield, Clock, Headphones, Award, Briefcase } from 'lucide-react';

const reasons = [
    {
        title: 'Expert Engineering',
        desc: 'Our team comprises elite developers with specializations in kernel-level optimizations and complex frontend architectures.',
        icon: <Users className="w-8 h-8" />,
        stat: '10+ Years'
    },
    {
        title: 'Zero-Trust Security',
        desc: 'We integrate security into the very core of our development lifecycle, not as an afterthought.',
        icon: <Shield className="w-8 h-8" />,
        stat: 'SSL Verified'
    },
    {
        title: 'High-Velocity Delivery',
        desc: 'Leveraging automated testing and CI/CD to deliver production-ready code in record time.',
        icon: <Clock className="w-8 h-8" />,
        stat: 'Agile Flow'
    },
    {
        title: 'Enterprise Support',
        desc: 'Dedicated architectural consulting and support available around the clock for global systems.',
        icon: <Headphones className="w-8 h-8" />,
        stat: '24/7 Live'
    },
    {
        title: 'Quality Assurance',
        desc: 'Meticulous attention to detail with automated unit, integration, and end-to-end testing.',
        icon: <Award className="w-8 h-8" />,
        stat: 'Top Tier'
    },
    {
        title: 'Strategic Partnership',
        desc: 'Aligning technological choices with your long-term business goals for sustainable growth.',
        icon: <Briefcase className="w-8 h-8" />,
        stat: 'B2B Focus'
    },
];

const WhyUs = () => {
    return (
        <section className="py-32 relative bg-[#050816] overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-bold font-display leading-[1.1]"
                    >
                        Defined by <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Precision</span>,<br />
                        Driven by Results
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reasons.map((reason, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -8, transition: { duration: 0.2 } }}
                            className="p-10 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent border border-white/5 hover:border-primary/20 transition-all group relative overflow-hidden"
                        >
                            {/* Secondary corner color */}
                            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[5rem] translate-x-8 -translate-y-8 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500"></div>

                            <div className="bg-primary/10 text-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                {reason.icon}
                            </div>

                            <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-gray-500 mb-4 tracking-tighter uppercase">{reason.stat}</div>

                            <h3 className="text-2xl font-bold mb-4 font-display text-white">{reason.title}</h3>
                            <p className="text-gray-400 leading-relaxed font-medium">
                                {reason.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
