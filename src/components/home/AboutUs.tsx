import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { ArrowRight, Award, Leaf } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutUs: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax or Reveal animation
            gsap.from(contentRef.current, {
                y: 100,
                opacity: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                    toggleActions: "play none none reverse"
                }
            });

            gsap.from(imageRef.current, {
                x: -50,
                opacity: 0,
                duration: 1.2,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                    toggleActions: "play none none reverse"
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-20 lg:py-32 bg-zinc-950 relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold-900/10 to-transparent pointer-events-none"></div>

            <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-0">

                    {/* Image Side (Left) */}
                    <div ref={imageRef} className="w-full lg:w-3/5 relative">
                        {/* Decorative Frame */}
                        <div className="absolute -top-4 -left-4 w-full h-full border-2 border-gold-500/30 rounded-none z-0 hidden lg:block"></div>

                        <div className="relative z-10 aspect-[16/9] lg:aspect-[4/3] overflow-hidden shadow-2xl shadow-black/50 group">
                            <img
                                src="/assets/images/about_us.jpg"
                                alt="Our Distillery Heritage"
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter grayscale sm:grayscale-0 hover:grayscale-0"
                            />
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:hidden"></div>
                        </div>

                        {/* Badge */}
                        <div className="absolute bottom-6 left-6 lg:-bottom-8 lg:-right-8 z-20 bg-gold-500 text-white p-6 shadow-xl backdrop-blur-sm bg-opacity-90 max-w-[150px] text-center">
                            <span className="block text-4xl font-serif font-bold mb-1">100+</span>
                            <span className="text-xs uppercase tracking-widest font-medium">Years of Heritage</span>
                        </div>
                    </div>

                    {/* Content Side (Right - Overlapping) */}
                    <div ref={contentRef} className="w-full lg:w-1/2 lg:-ml-20 relative z-20">
                        <div className="bg-zinc-900/90 backdrop-blur-xl border border-white/10 p-8 md:p-12 lg:p-16 shadow-2xl hover:border-gold-500/30 transition-colors duration-500">

                            <span className="inline-block py-1 px-3 border border-gold-500/30 rounded-full text-gold-400 text-xs font-semibold uppercase tracking-widest mb-6">
                                Our Story
                            </span>

                            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6 leading-tight">
                                Crafting the <span className="text-gold-500 italic">Spirit</span> of Excellence
                            </h2>

                            <p className="text-gray-400 mb-8 leading-relaxed font-light text-lg">
                                Born from a passion for perfection, White Lighting Distillery blends centuries-old traditions with modern innovation. Every bottle tells a story of dedication, patience, and the relentless pursuit of the extraordinary.
                            </p>

                            <div className="grid grid-cols-2 gap-6 mb-10">
                                <div className="flex items-start gap-4">
                                    <div className="p-2 rounded-full bg-white/5 text-gold-400 border border-white/10">
                                        <Award className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-medium mb-1">Award Winning</h4>
                                        <p className="text-xs text-gray-500">Recognized globally</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="p-2 rounded-full bg-white/5 text-gold-400 border border-white/10">
                                        <Leaf className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-medium mb-1">Sustainable</h4>
                                        <p className="text-xs text-gray-500">Eco-conscious process</p>
                                    </div>
                                </div>
                            </div>

                            <Link to="/about" className="w-full sm:w-auto inline-block">
                                <Button variant="outline" className="text-white border-white/20 hover:bg-white hover:text-black hover:border-white transition-all w-full md:w-auto group">
                                    Read Full Story <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AboutUs;
