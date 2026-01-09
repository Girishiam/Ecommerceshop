import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const GlobalLoader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Simulate loading progress
        const timer = setInterval(() => {
            setProgress(prev => {
                const next = prev + Math.random() * 15;
                if (next >= 100) {
                    clearInterval(timer);
                    return 100;
                }
                return next;
            });
        }, 300);

        // Ensure loader stays for at least 2.5s for the "mood"
        const completeTimer = setTimeout(() => {
            onComplete();
        }, 2500);

        return () => {
            clearInterval(timer);
            clearTimeout(completeTimer);
        };
    }, [onComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Ambient Pulse */}
            <div className="absolute inset-0 bg-gold-500/5 animate-pulse" />

            <div className="relative z-10 flex flex-col items-center">
                {/* Logo Animation */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="mb-8 relative"
                >
                    <div className="absolute inset-0 bg-gold-500/20 blur-3xl rounded-full" />
                    <img
                        src="/assets/images/logo.webp"
                        alt="W Lighting"
                        className="h-24 w-auto object-contain relative z-10 drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                    />
                </motion.div>

                {/* Text Reveal */}
                <div className="text-center space-y-2 overflow-hidden">
                    <motion.h1
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="font-serif text-3xl md:text-4xl text-white tracking-widest uppercase"
                    >
                        W Lighting
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="text-gold-500 text-sm tracking-[0.3em] font-light uppercase"
                    >
                        Distilling Excellence
                    </motion.p>
                </div>

                {/* Loading Line */}
                <div className="mt-12 w-64 h-[1px] bg-white/10 relative overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        className="absolute left-0 top-0 bottom-0 bg-gold-500 h-full shadow-[0_0_10px_#D4AF37]"
                    />
                </div>
            </div>
        </motion.div>
    );
};

export default GlobalLoader;
