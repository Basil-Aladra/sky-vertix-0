import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity, ArrowRight, LockKeyhole, ShieldCheck } from 'lucide-react';
import WebGLShader from './WebGLShader';

const proofPoints = [
    { label: 'Threat Surface', value: 'Mapped' },
    { label: 'Cloud Controls', value: 'Hardened' },
    { label: 'Response Flow', value: 'Automated' },
];

const telemetry = [
    { title: 'Runtime telemetry', value: '99.98%', icon: Activity },
    { title: 'Identity controls', value: 'Enforced', icon: LockKeyhole },
];

const Hero = () => {
    const shouldReduceMotion = useReducedMotion();

    const containerVariants = {
        hidden: {},
        visible: {
            transition: shouldReduceMotion
                ? {}
                : { staggerChildren: 0.12, delayChildren: 0.1 },
        },
    };

    const itemVariants = {
        hidden: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
        visible: shouldReduceMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            },
    };

    return (
        <section
            id="home"
            className="relative isolate min-h-screen overflow-hidden bg-dark text-white"
            aria-labelledby="hero-title"
        >
            <div
                className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_20%,rgba(0,102,255,0.18),transparent_32%),radial-gradient(circle_at_82%_38%,rgba(0,217,163,0.12),transparent_30%)]"
                aria-hidden="true"
            />
            <div
                className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
                aria-hidden="true"
            />

            <div className="container mx-auto grid min-h-screen items-center gap-14 px-6 py-32 md:grid-cols-[1.05fr_0.95fr] lg:gap-16">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="relative z-10 max-w-3xl text-left"
                >
                    <motion.p
                        variants={itemVariants}
                        className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-secondary"
                    >
                        Enterprise Cybersecurity & Software Engineering
                    </motion.p>

                    <motion.h1
                        id="hero-title"
                        variants={itemVariants}
                        className="text-balance font-display text-5xl font-bold leading-[0.98] tracking-normal text-white md:text-7xl"
                    >
                        Secure digital infrastructure for businesses that cannot afford failure.
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="mt-7 max-w-2xl text-pretty text-base leading-8 text-slate-300 md:text-lg"
                    >
                        Sky Vertix designs, builds, and hardens modern software platforms with security-first architecture,
                        cloud resilience, and operational precision.
                    </motion.p>

                    <motion.div
                        variants={itemVariants}
                        className="mt-10 flex flex-col gap-4 sm:flex-row"
                    >
                        <a href="#contact" className="btn-glow-primary group">
                            Start a Security Review
                            <ArrowRight
                                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                                aria-hidden="true"
                            />
                        </a>
                        <a href="#services" className="btn-glow-secondary">
                            Explore Capabilities
                        </a>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        className="mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3"
                        aria-label="Sky Vertix service strengths"
                    >
                        {proofPoints.map((point) => (
                            <div
                                key={point.label}
                                className="rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 backdrop-blur-md"
                            >
                                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">
                                    {point.label}
                                </p>
                                <p className="mt-1 text-sm font-semibold text-slate-100">{point.value}</p>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                <motion.div
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                    animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="glass-panel relative z-10 min-h-[420px] overflow-hidden rounded-2xl p-5 md:min-h-[520px]"
                    aria-label="Cybersecurity operations visual"
                >
                    <div className="absolute inset-0 opacity-75" aria-hidden="true">
                        <WebGLShader />
                    </div>

                    <div
                        className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.14),transparent_34%),radial-gradient(circle_at_top_left,rgba(0,102,255,0.18),transparent_42%)]"
                        aria-hidden="true"
                    />

                    <div className="relative z-10 flex h-full min-h-[380px] flex-col justify-between md:min-h-[480px]">
                        <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-xl">
                            <div className="flex min-w-0 items-center gap-3">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-white">Zero-Trust Monitor</p>
                                    <p className="truncate text-xs text-slate-400">Live policy intelligence</p>
                                </div>
                            </div>
                            <span className="shrink-0 rounded-full border border-secondary/20 bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary">
                                Active
                            </span>
                        </div>

                        <div className="mx-auto my-12 flex aspect-square w-full max-w-[280px] items-center justify-center rounded-full border border-white/10 bg-white/[0.035] backdrop-blur-md">
                            <div className="flex h-40 w-40 items-center justify-center rounded-full border border-primary/25 bg-primary/10 shadow-[0_0_80px_rgba(0,102,255,0.24)]">
                                <div className="h-20 w-20 rounded-full border border-secondary/30 bg-secondary/10 shadow-[0_0_70px_rgba(0,217,163,0.22)]" />
                            </div>
                        </div>

                        <div className="grid gap-3">
                            {telemetry.map(({ title, value, icon: Icon }) => (
                                <div
                                    key={title}
                                    className="rounded-xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-xl"
                                >
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="flex min-w-0 items-center gap-3">
                                            <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                                            <p className="truncate text-sm font-medium text-slate-200">{title}</p>
                                        </div>
                                        <p className="shrink-0 text-sm font-semibold text-white">{value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
