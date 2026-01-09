import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Mail, ArrowRight, Check } from 'lucide-react';

const Newsletter: React.FC = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setStatus('loading');
        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            setEmail('');
        }, 1500);
    };

    return (
        <section className="relative py-24 bg-black overflow-hidden border-t border-white/10">
            {/* Ambient Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gold-500/5 blur-[120px] rounded-full mix-blend-screen"></div>
                <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-white/5 blur-[120px] rounded-full mix-blend-screen"></div>
            </div>

            <div className="container max-w-4xl mx-auto px-6 relative z-10 text-center">
                <span className="text-gold-500 font-bold tracking-[0.2em] text-xs uppercase mb-4 block">Join the Inner Circle</span>
                <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Unlock Exclusive <span className="italic text-gray-400">Drops</span></h2>
                <p className="text-gray-400 mb-10 max-w-xl mx-auto text-lg leading-relaxed font-light">
                    Be the first to know about limited edition releases, private tastings, and distillery news.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
                    <div className="relative flex-1">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={status === 'success'}
                            className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-12 pr-6 text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 focus:bg-white/10 transition-all"
                        />
                    </div>
                    <Button
                        type="submit"
                        disabled={status !== 'idle'}
                        className={`min-w-[160px] rounded-full py-4 ${status === 'success' ? 'bg-green-600 hover:bg-green-700 text-white border-none' : 'bg-gold-500 hover:bg-gold-600 text-black border-none'}`}
                    >
                        {status === 'loading' ? (
                            <span className="animate-pulse">Joining...</span>
                        ) : status === 'success' ? (
                            <span className="flex items-center gap-2"><Check className="w-4 h-4" /> Joined</span>
                        ) : (
                            <span className="flex items-center gap-2">Subscribe <ArrowRight className="w-4 h-4" /></span>
                        )}
                    </Button>
                </form>

                <p className="mt-6 text-xs text-gray-600 uppercase tracking-widest">
                    No spam. Unsubscribe anytime.
                </p>
            </div>
        </section>
    );
};

export default Newsletter;
