import React, { useState, useEffect } from 'react';
import { MessageSquare, ArrowUp, X, Send, Bot } from 'lucide-react';
import { cn } from '../../utils/cn';

const FloatingUtilities: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isChatOpen, setIsChatOpen] = useState(false);

    // Scroll Visibility Logic
    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <div className="fixed bottom-24 right-4 sm:bottom-10 sm:right-10 z-[100] flex flex-col items-end gap-4 pointer-events-none">

            {/* Chat Widget Panel */}
            <div className={cn(
                "pointer-events-auto bg-zinc-900/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl w-[300px] sm:w-[350px] transition-all duration-300 origin-bottom-right overflow-hidden mb-2",
                isChatOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-10 pointer-events-none h-0"
            )}>
                {/* Chat Header */}
                <div className="bg-gold-500 p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-black/20 p-2 rounded-full text-white">
                            <Bot className="w-5 h-5" />
                        </div>
                        <div>
                            <h4 className="text-black font-serif font-bold text-sm">Concierge</h4>
                            <p className="text-black/70 text-[10px] uppercase font-medium tracking-wider text-left">Always Online</p>
                        </div>
                    </div>
                    <button onClick={() => setIsChatOpen(false)} className="text-black/60 hover:text-black transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Chat Body */}
                <div className="h-64 p-4 overflow-y-auto space-y-4 bg-zinc-950/50">
                    <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center border border-white/10 shrink-0">
                            <Bot className="w-4 h-4 text-gold-500" />
                        </div>
                        <div className="bg-zinc-800 border border-white/10 rounded-2xl rounded-tl-none p-3 text-xs text-gray-300 leading-relaxed shadow-sm">
                            <p>Welcome to White Lighting. I am your personal digital concierge. How may I assist you with your collection today?</p>
                        </div>
                    </div>
                    {/* Mock User Message (Optional for demo) */}
                    {/* <div className="flex gap-3 flex-row-reverse">
                         <div className="bg-gold-500/20 border border-gold-500/30 rounded-2xl rounded-tr-none p-3 text-xs text-gold-100 leading-relaxed">
                            <p>Do you sell vintage rye?</p>
                        </div>
                    </div> */}
                </div>

                {/* Chat Input */}
                <div className="p-3 border-t border-white/10 bg-zinc-900 flex gap-2">
                    <input
                        type="text"
                        placeholder="Type a message..."
                        className="flex-1 bg-black/50 border border-white/10 rounded-full px-4 py-2 text-xs text-white focus:outline-none focus:border-gold-500 transition-colors"
                    />
                    <button className="p-2 bg-gold-500 rounded-full text-black hover:bg-gold-400 transition-colors shadow-lg">
                        <Send className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Floating Action Buttons Container */}
            <div className="flex flex-col gap-4 pointer-events-auto">

                {/* Scroll To Top Button */}
                <button
                    onClick={scrollToTop}
                    className={cn(
                        "p-3 rounded-full bg-zinc-900/80 backdrop-blur-md border border-white/10 text-gold-500 shadow-2xl hover:bg-gold-500 hover:text-black hover:border-gold-500 hover:-translate-y-1 transition-all duration-500 ease-out flex items-center justify-center",
                        isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 pointer-events-none"
                    )}
                    aria-label="Scroll to top"
                >
                    <ArrowUp className="w-5 h-5" />
                </button>

                {/* Chat Toggle Button */}
                <button
                    onClick={() => setIsChatOpen(!isChatOpen)}
                    className={cn(
                        "p-4 rounded-full shadow-2xl transition-all duration-300 transform border hover:scale-105 active:scale-95 group",
                        isChatOpen ? "bg-zinc-900 border-white/20 text-white rotate-90" : "bg-gold-500 border-gold-400 text-black rotate-0"
                    )}
                    aria-label="Toggle Chat"
                >
                    {isChatOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6 group-hover:animate-pulse" />}

                    {/* Notification Badge */}
                    {!isChatOpen && (
                        <span className="absolute -top-1 -right-1 flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                        </span>
                    )}
                </button>
            </div>

        </div>
    );
};

export default FloatingUtilities;
