import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Linkedin, X } from 'lucide-react';

const LinkedInPopup = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Show popup after 2 seconds
        const showTimer = setTimeout(() => {
            setIsVisible(true);
        }, 2000);

        // Hide popup after 15 seconds of being visible
        const hideTimer = setTimeout(() => {
            setIsVisible(false);
        }, 17000); // 2s delay + 15s display

        return () => {
            clearTimeout(showTimer);
            clearTimeout(hideTimer);
        };
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.9 }}
                    className="fixed bottom-8 left-8 z-[100] max-w-sm w-full"
                >
                    <div className="glass-card !p-6 border-primary/20 relative group overflow-hidden">
                        {/* Animated background glow */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors"></div>

                        <button
                            onClick={() => setIsVisible(false)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
                        >
                            <X size={18} />
                        </button>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-[#0077B5] rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20">
                                <Linkedin className="text-white" size={24} />
                            </div>

                            <div className="flex-1">
                                <h4 className="text-white font-bold mb-1 font-display">Let's Connect!</h4>
                                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                                    Follow **Sky Vertix** on LinkedIn for the latest technical insights and project updates.
                                </p>

                                <a
                                    href="https://www.linkedin.com/company/sky-vertix/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 bg-[#0077B5] hover:bg-[#006699] text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/20"
                                >
                                    Follow Us <Linkedin size={16} />
                                </a>
                            </div>
                        </div>

                        {/* Progress bar for auto-hide */}
                        <motion.div
                            initial={{ width: "100%" }}
                            animate={{ width: "0%" }}
                            transition={{ duration: 15, ease: "linear" }}
                            className="absolute bottom-0 left-0 h-1 bg-primary/30"
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default LinkedInPopup;
