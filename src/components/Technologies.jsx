import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import { Layout, Server, Cloud, Database } from 'lucide-react';

const techCategories = [
    {
        name: 'Frontend',
        icon: <Layout size={24} />,
        color: 'rgba(59, 130, 246, 0.15)', // Blue glow
        borderColor: 'group-hover:border-blue-500/30',
        textColor: 'group-hover:text-blue-400',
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
        icon: <Server size={24} />,
        color: 'rgba(16, 185, 129, 0.15)', // Green glow
        borderColor: 'group-hover:border-emerald-500/30',
        textColor: 'group-hover:text-emerald-400',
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
        icon: <Cloud size={24} />,
        color: 'rgba(139, 92, 246, 0.15)', // Purple glow
        borderColor: 'group-hover:border-violet-500/30',
        textColor: 'group-hover:text-violet-400',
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
        icon: <Database size={24} />,
        color: 'rgba(249, 115, 22, 0.15)', // Orange glow
        borderColor: 'group-hover:border-orange-500/30',
        textColor: 'group-hover:text-orange-400',
        techs: [
            { name: 'PostgreSQL', icon: 'https://img.icons8.com/color/48/postgreesql.png' },
            { name: 'MongoDB', icon: 'https://img.icons8.com/color/48/mongodb.png' },
            { name: 'Redis', icon: 'https://img.icons8.com/color/48/redis.png' },
            { name: 'GraphQL', icon: 'https://img.icons8.com/color/48/graphql.png' },
            { name: 'MySQL', icon: 'https://img.icons8.com/color/48/mysql-logo.png' },
        ],
    },
];

const TechCard = ({ category, index }) => {
    const ref = useRef(null);
    const [isHovered, setIsHovered] = useState(false);
    
    // Mouse coordinates for the follower effect
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };

    // Create a dynamic radial gradient bound to mouse coordinates
    const backgroundGlow = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, ${category.color}, transparent 80%)`;

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className={`relative bg-[#0A0E27]/50 backdrop-blur-md border border-white/5 rounded-[2rem] p-8 md:p-10 overflow-hidden group transition-colors duration-500 ${category.borderColor} shadow-2xl`}
        >
            {/* Soft Radial Gradient Mouse Follower */}
            <motion.div 
                className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0"
                style={{
                    background: backgroundGlow,
                    opacity: isHovered ? 1 : 0
                }}
            />

            <div className="relative z-10">
                {/* Category Header */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-10 border-b border-white/5 pb-8">
                    <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-white transition-all duration-300 shadow-inner group-hover:scale-110">
                        {category.icon}
                    </div>
                    <div>
                        <h3 className={`text-xl font-bold tracking-[0.2em] uppercase text-white transition-colors duration-300 ${category.textColor}`}>
                            {category.name}
                        </h3>
                    </div>
                </div>

                {/* Tech Logos Grid */}
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-4">
                    {category.techs.map((tech, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.15, y: -5 }}
                            transition={{ type: "spring", stiffness: 400, damping: 20 }}
                            className="flex flex-col items-center justify-center gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.08] hover:border-white/10 transition-colors cursor-pointer group/logo h-24"
                        >
                            {/* Monochrome by default, full color on hover */}
                            <img 
                                src={tech.icon} 
                                alt={tech.name} 
                                className="w-8 h-8 object-contain filter grayscale opacity-50 group-hover/logo:grayscale-0 group-hover/logo:opacity-100 transition-all duration-300" 
                            />
                            <span className="text-[9px] font-bold text-gray-500 text-center uppercase tracking-widest group-hover/logo:text-gray-300 transition-colors">
                                {tech.name}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

const Technologies = () => {
    return (
        <section className="py-32 relative bg-[#03050D] border-y border-white/[0.02] overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-20 gap-8">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-4"
                        >
                            Technology Stack
                        </motion.div>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight text-white"
                        >
                            Modern Tools for <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600">Complex Solutions</span>
                        </motion.h2>
                    </div>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-gray-400 max-w-sm text-lg leading-relaxed"
                    >
                        We architect platforms using the optimal stack based on your specific performance, security, and scaling requirements.
                    </motion.p>
                </div>

                {/* Responsive Bento-Grid */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8 max-w-7xl mx-auto">
                    {techCategories.map((cat, index) => (
                        <TechCard key={index} category={cat} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Technologies;
