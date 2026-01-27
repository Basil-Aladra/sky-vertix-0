import React from 'react';
import { Github, Twitter, Linkedin, Facebook, ArrowUp } from 'lucide-react';
import { toast } from 'react-hot-toast';
import FlickeringGrid from './FlickeringGrid';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSocialClick = (platform) => {
        if (platform === 'Linkedin') {
            window.open('https://www.linkedin.com/company/sky-vertix/', '_blank');
            return;
        }
        toast("No account currently available for " + platform + ". Stay tuned!", {
            icon: '🚀',
            style: {
                borderRadius: '12px',
                background: '#0F172A',
                color: '#fff',
                border: '1px solid rgba(255, 255, 255, 0.1)',
            },
        });
    };

    const socialIcons = [
        { Icon: Github, name: 'Github' },
        { Icon: Twitter, name: 'Twitter' },
        { Icon: Linkedin, name: 'Linkedin' },
        { Icon: Facebook, name: 'Facebook' },
    ];

    return (
        <footer className="relative py-24 overflow-hidden bg-[#050816]">
            {/* Flickering Grid Background */}
            <div className="absolute inset-0 z-0">
                <FlickeringGrid
                    className="w-full h-full"
                    squareSize={4}
                    gridGap={6}
                    color="#60A5FA"
                    maxOpacity={0.15}
                    flickerChance={0.08}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 lg:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <img src="/src/assets/images/logo.jpg" alt="Sky Vertix Logo" className="w-10 h-10 rounded-lg object-cover" />
                            <span className="text-2xl font-bold tracking-tight text-white font-display">Sky Vertix</span>
                        </div>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            Leading the way in digital transformation and innovative software solutions designed for the future.
                        </p>
                        <div className="flex gap-4">
                            {socialIcons.map(({ Icon, name }, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleSocialClick(name)}
                                    className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-primary/20 hover:border-primary transition-all group"
                                    title={name}
                                >
                                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 text-lg font-display">Services</h4>
                        <ul className="space-y-4 text-gray-400 font-medium">
                            <li><a href="#services" className="hover:text-primary transition-colors">Web Development</a></li>
                            <li><a href="#services" className="hover:text-primary transition-colors">Mobile Applications</a></li>
                            <li><a href="#services" className="hover:text-primary transition-colors">UI/UX Design</a></li>
                            <li><a href="#services" className="hover:text-primary transition-colors">Cloud Security</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 text-lg font-display">Quick Links</h4>
                        <ul className="space-y-4 text-gray-400 font-medium">
                            <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
                            <li><a href="#process" className="hover:text-primary transition-colors">Our Process</a></li>
                            <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
                            <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 text-lg font-display">Stay Updated</h4>
                        <p className="text-gray-400 mb-6">Subscribe to our newsletter for latest tech insights.</p>
                        <div className="flex gap-2">
                            <input type="email" placeholder="skyvertix2025@proton.me" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 flex-1 focus:outline-none focus:border-primary text-sm transition-all" />
                            <button className="bg-primary p-3 rounded-xl hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20">
                                <ArrowUp className="w-5 h-5 rotate-45" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} Sky Vertix. All rights reserved.
                    </p>
                    <div className="flex gap-8 text-sm text-gray-500 font-medium">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                    <button
                        onClick={scrollToTop}
                        className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 hover:border-primary transition-all group shadow-xl"
                    >
                        <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
