import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import { Code, Globe, Smartphone, Cloud, PenTool, BarChart, ChevronRight } from 'lucide-react';

const services = [
    {
        title: 'Custom Software',
        desc: 'Bespoke architectures engineered for performance, reliability, and enterprise scale.',
        icon: <Code />,
    },
    {
        title: 'Digital Ecosystems',
        desc: 'Interconnected web experiences that bridge the gap between users and technology.',
        icon: <Globe />,
    },
    {
        title: 'Mobile Architecture',
        desc: 'Frictionless cross-platform applications with native-grade performance and feel.',
        icon: <Smartphone />,
    },
    {
        title: 'Cloud Intelligence',
        desc: 'Scaling infrastructure through automated CI/CD and secure cloud optimization.',
        icon: <Cloud />,
    },
    {
        title: 'Product Design',
        desc: 'Psychology-driven UI/UX that prioritizes user flow and aesthetic impact.',
        icon: <PenTool />,
    },
    {
        title: 'Technical Strategy',
        desc: 'Future-proofing your business through expert technical roadmaps.',
        icon: <BarChart />,
    },
];

const TiltCard = ({ service }) => {
    const ref = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    // Motion values for tilt effect (normalized -0.5 to 0.5)
    const tiltX = useMotionValue(0);
    const tiltY = useMotionValue(0);

    // Motion values for the spotlight glow (pixel coordinates)
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Springs for smooth tilt physics
    const rotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [7, -7]), { stiffness: 400, damping: 30 });
    const rotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-7, 7]), { stiffness: 400, damping: 30 });

    // Dynamic background template for the glowing effect
    const backgroundGlow = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.1), transparent 80%)`;

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        
        // Calculate tilt percentages
        const xPct = (e.clientX - rect.left) / rect.width - 0.5;
        const yPct = (e.clientY - rect.top) / rect.height - 0.5;
        tiltX.set(xPct);
        tiltY.set(yPct);

        // Calculate pixel coordinates for the spotlight
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        // Reset tilt smoothly
        tiltX.set(0);
        tiltY.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformPerspective: 1000 }}
            className="relative h-full rounded-2xl bg-[#0A0E27]/60 border border-white/[0.08] overflow-hidden group cursor-pointer backdrop-blur-sm"
        >
            {/* Spotlight Glow Effect (Dynamic position based on mouse) */}
            <motion.div 
                className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0"
                style={{
                    background: backgroundGlow,
                    opacity: isHovered ? 1 : 0
                }}
            />

            {/* Glowing Border Box Shadow effect on Hover */}
            <div className={`absolute inset-0 rounded-2xl border border-white/20 transition-opacity duration-500 z-10 pointer-events-none ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>

            {/* Card Content */}
            <div className="relative z-20 p-8 flex flex-col h-full">
                {/* Icon in Glassmorphism Circle */}
                <div className="mb-8 w-14 h-14 rounded-full bg-white/[0.03] backdrop-blur-md border border-white/10 flex items-center justify-center text-white shadow-xl transform group-hover:scale-110 group-hover:bg-white/[0.08] transition-all duration-500 ease-out">
                    {React.cloneElement(service.icon, { size: 24, strokeWidth: 1.5 })}
                </div>

                <h3 className="text-2xl font-bold mb-4 text-white font-display tracking-wide">{service.title}</h3>

                <p className="text-gray-400 leading-relaxed text-sm md:text-base mb-8 flex-grow group-hover:text-gray-300 transition-colors duration-300">
                    {service.desc}
                </p>

                <div className="flex items-center gap-2 text-sm font-semibold text-gray-500 group-hover:text-white transition-colors duration-300 mt-auto">
                    Explore Capability <ChevronRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                </div>
            </div>
        </motion.div>
    );
};

// Container variants for staggered fade-in
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: "easeOut" }
    }
};

const Services = () => {
    return (
        <section id="services" className="py-32 bg-[#03050D] relative overflow-hidden">
            {/* High-end subtle grid background */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '64px 64px' }}></div>
            
            {/* Top divider line */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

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
                        className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 font-display tracking-tight"
                    >
                        Engineering the <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">Invisible Complexity</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto"
                    >
                        We don't just build software; we architect solutions that handle the complexity of the modern digital landscape.
                    </motion.p>
                </div>

                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                >
                    {services.map((service, index) => (
                        <motion.div key={index} variants={itemVariants} className="h-full">
                            <TiltCard service={service} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Services;
