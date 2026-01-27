import React from 'react';
import { motion } from 'framer-motion';

const techCategories = [
    {
        name: 'Frontend',
        icon: 'https://img.icons8.com/fluency/48/source-code.png',
        techs: [
            { name: 'React', icon: 'https://img.icons8.com/color/48/react-native.png' },
            { name: 'Next.js', icon: 'https://img.icons8.com/color/48/nextjs.png' },
            { name: 'Vue.js', icon: 'https://img.icons8.com/color/48/vue-js.png' },
            { name: 'Tailwind', icon: 'https://img.icons8.com/color/48/tailwindcss.png' },
            { name: 'Framer', icon: 'https://img.icons8.com/?size=100&id=G7NMjcZM9R01&format=png&color=000000' },
        ],
    },
    {
        name: 'Backend',
        icon: 'https://img.icons8.com/fluency/48/api.png',
        techs: [
            { name: 'Node.js', icon: 'https://img.icons8.com/color/48/nodejs.png' },
            { name: 'Python', icon: 'https://img.icons8.com/color/48/python.png' },
            { name: 'Go', icon: 'https://img.icons8.com/color/48/golang.png' },
            { name: 'Django', icon: 'https://img.icons8.com/color/48/django.png' },
            { name: 'Express', icon: 'https://img.icons8.com/fluency/48/express-js.png' },
        ],
    },
    {
        name: 'Cloud & Ops',
        icon: 'https://img.icons8.com/fluency/48/cloud-lighting.png',
        techs: [
            { name: 'AWS', icon: 'https://img.icons8.com/color/48/amazon-web-services.png' },
            { name: 'Docker', icon: 'https://img.icons8.com/color/48/docker.png' },
            { name: 'K8s', icon: 'https://img.icons8.com/color/48/kubernetes.png' },
            { name: 'GCP', icon: 'https://img.icons8.com/color/48/google-cloud-platform.png' },
            { name: 'CI/CD', icon: 'https://img.icons8.com/color/48/github.png' },
        ],
    },
    {
        name: 'Database',
        icon: 'https://img.icons8.com/fluency/48/database.png',
        techs: [
            { name: 'PostgreSQL', icon: 'https://img.icons8.com/color/48/postgreesql.png' },
            { name: 'MongoDB', icon: 'https://img.icons8.com/color/48/mongodb.png' },
            { name: 'Redis', icon: 'https://img.icons8.com/color/48/redis.png' },
            { name: 'GraphQL', icon: 'https://img.icons8.com/color/48/graphql.png' },
            { name: 'MySQL', icon: 'https://img.icons8.com/color/48/mysql-logo.png' },
        ],
    },
];

const Technologies = () => {
    return (
        <section className="py-32 relative bg-[#070B1D]/50 border-y border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
                    <div className="max-w-xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="text-primary font-bold tracking-widest uppercase text-xs mb-4"
                        >
                            Technology Stack
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl font-bold font-display">Modern Tools for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Complex Solutions</span></h2>
                    </div>
                    <p className="text-gray-500 max-w-sm text-lg">We select the optimal stack based on your specific performance and scaling requirements.</p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {techCategories.map((cat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white/5 backdrop-blur-sm border border-white/10 p-10 rounded-3xl group hover:border-primary/50 transition-all duration-500"
                        >
                            <div className="mb-8 flex items-center gap-4 border-b border-white/10 pb-6">
                                <img src={cat.icon} alt={cat.name} className="w-10 h-10 grayscale group-hover:grayscale-0 transition-all duration-500" />
                                <h3 className="text-2xl font-bold text-white font-display group-hover:text-primary transition-colors">{cat.name}</h3>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {cat.techs.map((tech, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ scale: 1.05 }}
                                        className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.08] transition-all cursor-default"
                                    >
                                        <img src={tech.icon} alt={tech.name} className="w-8 h-8 object-contain" />
                                        <span className="text-[10px] font-bold text-gray-400 text-center uppercase tracking-tighter">{tech.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Technologies;
