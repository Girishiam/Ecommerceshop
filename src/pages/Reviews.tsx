import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { cn } from '../utils/cn';

// Mock Data
const reviews = [
    {
        id: 1,
        name: "James Sterling",
        role: "Whiskey Connoisseur",
        rating: 5,
        content: "The balance of flavors in the Midnight Gin is simply unparalleled. It has become a staple in my collection.",
        date: "2 days ago",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100"
    },
    {
        id: 2,
        name: "Elena Rodriguez",
        role: "Sommelier",
        rating: 5,
        content: "White Lighting's delivery service is as premium as their spirits. The packaging alone is a work of art.",
        date: "1 week ago",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100"
    },
    {
        id: 3,
        name: "Arthur Pendelton",
        role: "Verified Buyer",
        rating: 4,
        content: "Exquisite taste. I would highly recommend the limited edition releases. They go fast for a reason.",
        date: "2 weeks ago",
        image: null
    },
    {
        id: 4,
        name: "Sarah Jenkins",
        role: "Mixologist",
        rating: 5,
        content: "As a bartender, I value consistency and depth. These spirits deliver both in spades. My clients love the cocktails I create with them.",
        date: "3 weeks ago",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100"
    },
    {
        id: 5,
        name: "Michael Chen",
        role: "Collector",
        rating: 5,
        content: "I've tried many luxury brands, but this one stands out. The attention to detail is evident in every sip.",
        date: "1 month ago",
        image: null
    },
    {
        id: 6,
        name: "Victoria H.",
        role: "Enthusiast",
        rating: 5,
        content: "Absolutely stunning bottle design and the liquid inside matches the quality. A perfect gift.",
        date: "1 month ago",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100"
    }
];

const ReviewsPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-neutral-950 text-white pt-32 pb-20">
            <div className="container max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block py-1 px-3 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 text-xs font-bold uppercase tracking-widest mb-4"
                    >
                        Community Voices
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-serif text-5xl md:text-7xl mb-6"
                    >
                        Wall of <span className="text-gold-500 italic">Excellence</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 max-w-2xl mx-auto text-lg font-light"
                    >
                        Discover why connoisseurs worldwide choose White Lighting for their most memorable moments.
                    </motion.p>
                </div>

                {/* Reviews Grid (Masonry-style visually) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-gold-500/30 transition-colors duration-300 relative group overflow-hidden"
                        >
                            {/* Decorative Quote Icon */}
                            <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5 rotate-180 group-hover:text-gold-500/10 transition-colors" />

                            <div className="flex items-center gap-1 text-gold-500 mb-6">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} className={cn("w-4 h-4", i < review.rating ? "fill-current" : "text-gray-700")} />
                                ))}
                            </div>

                            <p className="text-gray-300 leading-relaxed mb-8 relative z-10 font-light text-lg">
                                "{review.content}"
                            </p>

                            <div className="flex items-center gap-4 mt-auto">
                                <div className="w-12 h-12 rounded-full overflow-hidden bg-white/10 flex items-center justify-center shrink-0">
                                    {review.image ? (
                                        <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="font-bold text-gold-500 text-xl">{review.name.charAt(0)}</span>
                                    )}
                                </div>
                                <div>
                                    <h4 className="font-serif font-bold text-white leading-none mb-1">{review.name}</h4>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">{review.role}</p>
                                </div>
                            </div>

                            {/* Hover Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-gold-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>

                {/* Call to Action */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-32 text-center bg-white/5 rounded-3xl p-12 border border-white/10 relative overflow-hidden"
                >
                    <div className="relative z-10">
                        <h2 className="font-serif text-3xl md:text-4xl mb-4">Share Your Experience</h2>
                        <p className="text-gray-400 mb-8 max-w-xl mx-auto">Join our community of distinguished members and get exclusive access to limited releases.</p>
                        <button className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-gold-500 transition-colors duration-300">
                            Write a Review
                        </button>
                    </div>
                    {/* Background decoration */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/10 blur-[100px] rounded-full pointing-events-none" />
                </motion.div>

            </div>
        </div>
    );
};

export default ReviewsPage;
