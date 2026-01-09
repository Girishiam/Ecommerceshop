import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Button } from '../ui/Button';

const Hero: React.FC = () => {
    const contentRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // GSAP Entrance Animation
        const ctx = gsap.context(() => {
            gsap.from(contentRef.current?.children ?? [], {
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out",
                delay: 0.5
            });

            gsap.from(imageRef.current, {
                scale: 1.1,
                opacity: 0,
                duration: 1.5,
                ease: "power2.out"
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden">

            {/* Background Image */}
            <div ref={imageRef} className="absolute inset-0 z-0">
                <img
                    src="/assets/images/hero_section image.webp"
                    alt="Premium Spirits"
                    className="w-full h-full object-cover"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent dark:from-black/90 dark:via-black/70 dark:to-black/30"></div>
            </div>

            {/* Content */}
            <div className="container max-w-7xl mx-auto px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center h-full pt-32">

                {/* Left Column: Typography */}
                <div ref={contentRef} className="max-w-2xl text-white pt-10 md:pt-20">
                    <div className="flex items-center gap-3 mb-8">
                        <span className="px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-xs font-semibold uppercase tracking-[0.2em] text-gold-200">
                            Est. 2024
                        </span>
                        <div className="h-px w-12 bg-white/20"></div>
                        <span className="text-xs font-medium tracking-widest text-gray-300 uppercase">Premium Spirits</span>
                    </div>

                    <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl font-medium leading-[1.1] md:leading-[0.95] mb-6 md:mb-8 tracking-tight drop-shadow-lg">
                        Crafted for the <br />
                        <span className="italic text-gold-300">
                            Exceptional
                        </span>
                    </h1>

                    <p className="text-base sm:text-lg md:text-xl text-gray-300/90 mb-8 md:mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed font-light tracking-wide drop-shadow-md">
                        Discover a curated collection of the world's finest vodkas and wines.
                        Elevate your standards with our award-winning selection.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto">
                        <Link to="/products" className="w-full sm:w-auto">
                            <Button size="lg" className="rounded-none w-full px-10 shadow-gold-500/20 shadow-xl">
                                Shop Collection
                            </Button>
                        </Link>
                        <Link to="/about" className="w-full sm:w-auto">
                            <Button variant="outline" size="lg" className="rounded-none w-full px-10 text-white border-white/30 hover:bg-white/5 hover:border-white backdrop-blur-sm">
                                Our Story
                            </Button>
                        </Link>
                    </div>

                    <div className="mt-12 md:mt-16 flex items-center justify-center lg:justify-start gap-8 sm:gap-12 py-6 md:py-8 border-t border-white/10">
                        <div className="text-center lg:text-left">
                            <p className="font-serif text-3xl sm:text-4xl text-white">250+</p>
                            <p className="text-[10px] sm:text-xs tracking-widest text-gold-200/80 uppercase mt-1">Premium Brands</p>
                        </div>
                        <div className="text-center lg:text-left">
                            <p className="font-serif text-3xl sm:text-4xl text-white">15k+</p>
                            <p className="text-[10px] sm:text-xs tracking-widest text-gold-200/80 uppercase mt-1">Happy Customers</p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Symmetrical Diamond Grid */}
                <div className="hidden lg:flex items-center justify-end relative perspective-1000">
                    <div className="relative transform rotate-45 grid grid-cols-2 gap-4 p-4 rounded-[2rem] bg-gradient-to-br from-white/10 to-transparent backdrop-blur-sm border border-white/10 shadow-2xl transition-transform duration-700 hover:rotate-45 hover:scale-105">

                        {/* Item 1 */}
                        <div className="group w-40 h-40 relative overflow-hidden rounded-2xl bg-black/20 border border-white/20 shadow-inner">
                            <div className="absolute inset-0 -rotate-45 scale-[1.6] transition-transform duration-700 group-hover:scale-[1.8]">
                                <img src="/assets/images/product1.webp" alt="Premium Vodka" className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute inset-0 bg-gold-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>

                        {/* Item 2 */}
                        <div className="group w-40 h-40 relative overflow-hidden rounded-2xl bg-black/20 border border-white/20 shadow-inner">
                            <div className="absolute inset-0 -rotate-45 scale-[1.6] transition-transform duration-700 group-hover:scale-[1.8]">
                                <img src="/assets/images/Product2.webp" alt="Aged Whiskey" className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute inset-0 bg-gold-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>

                        {/* Item 3 */}
                        <div className="group w-40 h-40 relative overflow-hidden rounded-2xl bg-black/20 border border-white/20 shadow-inner">
                            <div className="absolute inset-0 -rotate-45 scale-[1.6] transition-transform duration-700 group-hover:scale-[1.8]">
                                <img src="/assets/images/product3.webp" alt="Fine Wine" className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute inset-0 bg-gold-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>

                        {/* Item 4 */}
                        <div className="group w-40 h-40 relative overflow-hidden rounded-2xl bg-black/20 border border-white/20 shadow-inner">
                            <div className="absolute inset-0 -rotate-45 scale-[1.6] transition-transform duration-700 group-hover:scale-[1.8]">
                                <img src="/assets/images/product4.webp" alt="Craft Gin" className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute inset-0 bg-gold-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>

                    </div>

                    {/* Decorative Orbit/Glow */}
                    <div className="absolute inset-0 -z-10 flex items-center justify-center">
                        <div className="w-[28rem] h-[28rem] rounded-full border border-gold-500/20 animate-[spin_10s_linear_infinite]"></div>
                        <div className="absolute w-[22rem] h-[22rem] rounded-full border border-white/5 animate-[spin_15s_linear_infinite_reverse]"></div>
                        <div className="absolute w-64 h-64 bg-gold-500/10 rounded-full blur-3xl"></div>
                    </div>
                </div>
            </div>

            {/* Aesthetic Decorative Elements */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black via-black/50 to-transparent z-0"></div>
        </div>
    );
};

export default Hero;
