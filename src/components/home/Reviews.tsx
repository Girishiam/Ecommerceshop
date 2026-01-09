import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, CheckCircle2, Quote, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

const reviews = [
    {
        id: 1,
        name: "James Sterling",
        role: "verified buyer",
        avatar: "JS",
        rating: 5,
        text: "The Obsidian Reserve is quite simply the smoothest vodka I have ever tasted. The bottle itself is a masterpiece."
    },
    {
        id: 2,
        name: "Elena Richardson",
        role: "sommelier",
        avatar: "ER",
        rating: 5,
        text: "An exceptional collection. The wine selection rivals that of the finest cellars in Bordeaux. Highly recommended."
    },
    {
        id: 3,
        name: "Marcus Chen",
        role: "collector",
        avatar: "MC",
        rating: 4,
        text: "Fast shipping and impeccable packaging. The Gold Leaf Whiskey exceeded my expectations in every way."
    },
    {
        id: 4,
        name: "Sarah Jenkins",
        role: "verified buyer",
        avatar: "SJ",
        rating: 5,
        text: "I bought the gift set for my husband. He was blown away by the presentation and the quality of the spirits."
    },
    {
        id: 5,
        name: "David Alverez",
        role: "mixologist",
        avatar: "DA",
        rating: 5,
        text: "As a professional, I appreciate consistency. White Lighting delivers perfection in every single batch."
    },
    {
        id: 6,
        name: "Victoria Hale",
        role: "verified buyer",
        avatar: "VH",
        rating: 5,
        text: "The concierge service helped me find a rare vintage I've been hunting for years. Truly world-class service."
    }
];

const Reviews: React.FC = () => {
    return (
        <section className="py-24 bg-[#F9F9F7] relative overflow-hidden">

            {/* Header */}
            <div className="container max-w-7xl mx-auto px-6 mb-16">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-center md:text-left">
                    <div>
                        <span className="text-gold-600 font-semibold tracking-widest text-xs uppercase mb-3 block">Voices of Excellence</span>
                        <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mb-2">What They <span className="italic text-gold-600">Say</span></h2>
                    </div>
                    <div className="flex justify-center md:block">
                        <Link to="/reviews">
                            <Button className="gap-2 bg-black text-white border-none hover:bg-gold-500 hover:text-black transition-all shadow-lg rounded-full px-8">
                                See All Reviews <ArrowRight className="w-4 h-4" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Infinite Marquee - Row 1 (Left) */}
            <div className="flex overflow-hidden mb-8 mask-linear-fade">
                <div className="flex gap-8 animate-marquee touch-pan-x pl-8">
                    {[...reviews, ...reviews].map((review, i) => (
                        <TiltCard key={`${review.id}-1-${i}`} review={review} />
                    ))}
                </div>
            </div>

            {/* Infinite Marquee - Row 2 (Right) */}
            <div className="flex overflow-hidden mask-linear-fade">
                <div className="flex gap-8 animate-marquee-reverse touch-pan-x pl-8">
                    {[...reviews, ...reviews].reverse().map((review, i) => (
                        <TiltCard key={`${review.id}-2-${i}`} review={review} />
                    ))}
                </div>
            </div>

            {/* Overlay Gradients for smooth fade at edges */}
            <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-[#F9F9F7] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-[#F9F9F7] to-transparent z-10 pointer-events-none"></div>

        </section>
    );
};

const TiltCard = ({ review }: { review: any }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [rotation, setRotation] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10; // Invert tilt
        const rotateY = ((x - centerX) / centerX) * 10;

        setRotation({ x: rotateX, y: rotateY });
    };

    const handleMouseLeave = () => {
        setRotation({ x: 0, y: 0 });
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-[350px] md:w-[400px] flex-shrink-0 perspective-1000 group hover:z-20"
        >
            <div
                className={cn(
                    "bg-white p-8 rounded-xl shadow-sm border border-gray-100 transition-all duration-200 ease-out",
                    "group-hover:shadow-2xl group-hover:border-gold-200",
                )}
                style={{
                    transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(1.02, 1.02, 1.02)`,
                    transformStyle: 'preserve-3d'
                }}
            >
                <div className="flex items-start justify-between mb-6 transform translate-z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-serif font-bold text-sm">
                            {review.avatar}
                        </div>
                        <div>
                            <h4 className="text-gray-900 font-semibold text-sm leading-tight">{review.name}</h4>
                            <div className="flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-gold-500" />
                                <span className="text-[10px] uppercase tracking-wider text-gray-400 font-medium">{review.role}</span>
                            </div>
                        </div>
                    </div>
                    <Quote className="w-8 h-8 text-gold-100 fill-current" />
                </div>

                <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className={cn("w-4 h-4", i < review.rating ? "fill-gold-400 text-gold-400" : "text-gray-200")} />
                    ))}
                </div>

                <p className="text-gray-600 font-light leading-relaxed text-sm">
                    "{review.text}"
                </p>
            </div>
        </div>
    );
};

export default Reviews;
