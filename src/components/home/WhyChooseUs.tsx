import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Gem, Globe, Truck, UserCheck, Leaf, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        id: 1,
        icon: ShieldCheck,
        title: "Mastery",
        subtitle: "Decades of distilling expertise.",
        description: "Our master distillers blend centuries of tradition with modern scientific precision to create spirits of unmatched character."
    },
    {
        id: 2,
        icon: Gem,
        title: "Purity",
        subtitle: "Rare, organic ingredients.",
        description: "We source strictly non-GMO grains and hand-foraged botanicals, ensuring every drop is free from additives."
    },
    {
        id: 3,
        icon: Globe,
        title: "Legacy",
        subtitle: "Celebrated worldwide.",
        description: "From intimate tasting rooms in Kyoto to grand halls in Paris, our bottles are recognized symbols of excellence."
    },
    {
        id: 4,
        icon: Truck,
        title: "Access",
        subtitle: "Exclusive vintage drops.",
        description: "Members receive priority access to our limited-run single cask releases before they reach the public market."
    },
    {
        id: 5,
        icon: UserCheck,
        title: "Service",
        subtitle: "Personal curation.",
        description: "Our concierge team works directly with you to build a cellar that reflects your personal taste and investment goals."
    },
    {
        id: 6,
        icon: Leaf,
        title: "Future",
        subtitle: "Zero-waste production.",
        description: "We are pioneering sustainable distilling with 100% renewable energy and closed-loop water systems."
    }
];

const WhyChooseUs: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(headerRef.current, {
                y: 50,
                opacity: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 bg-zinc-950 relative overflow-hidden">

            {/* Header */}
            <div ref={headerRef} className="container max-w-7xl mx-auto px-6 mb-16 text-center">
                <span className="text-gold-500 font-semibold tracking-widest text-xs uppercase mb-3 block">The Difference</span>
                <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Why We <span className="italic text-gold-500">Endure</span></h2>
            </div>

            {/* Accordion Container (Desktop) / Stack (Mobile) */}
            <div className="w-full max-w-[1400px] mx-auto h-[800px] lg:h-[600px] flex flex-col lg:flex-row px-4 lg:px-0 gap-2 lg:gap-0">
                {features.map((feature, index) => (
                    <div
                        key={feature.id}
                        className="group relative flex-1 lg:hover:flex-[3] hover:flex-[2] transition-all duration-700 ease-out overflow-hidden cursor-crosshair min-h-[100px]"
                    >
                        {/* Background Image Slice */}
                        <div
                            className="absolute inset-0 bg-cover bg-no-repeat transition-transform duration-1000 group-hover:scale-110"
                            style={{
                                backgroundImage: `url('/assets/images/about_us.jpg')`,
                                backgroundPosition: `${index * 20}% center` // Shifts image for panorama effect
                            }}
                        ></div>

                        {/* Dark Overlay (Fades on hover) */}
                        <div className="absolute inset-0 bg-black/70 lg:bg-black/60 group-hover:bg-black/30 transition-colors duration-500 backdrop-blur-[2px] group-hover:backdrop-blur-0"></div>

                        {/* Border Separator */}
                        <div className="absolute right-0 top-0 w-full h-px lg:w-px lg:h-full bg-white/10 z-20 pointer-events-none"></div>

                        {/* Content */}
                        <div className="absolute inset-0 p-6 lg:p-10 flex flex-col justify-end z-20">

                            {/* Icon & Title - Always Visible */}
                            <div className="bg-black/40 backdrop-blur-md p-3 rounded-xl w-fit mb-4 border border-white/10 group-hover:bg-gold-500 group-hover:border-gold-500 transition-colors duration-500">
                                <feature.icon className="w-6 h-6 text-white" />
                            </div>

                            <div className="bg-gradient-to-t from-black via-black/80 to-transparent p-4 -mx-4 -mb-4 lg:bg-none lg:p-0 lg:m-0">
                                <h3 className="text-2xl font-serif text-white font-bold mb-1 translate-y-0 lg:group-hover:-translate-y-2 transition-transform duration-500">
                                    {feature.title}
                                </h3>
                                <p className="text-gold-400 text-xs font-bold uppercase tracking-wider mb-2 lg:opacity-100 opacity-100">
                                    {feature.subtitle}
                                </p>

                                {/* Description - Reveal on Hover */}
                                <div className="max-w-md overflow-hidden max-h-0 lg:group-hover:max-h-40 group-hover:max-h-40 transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100">
                                    <p className="text-gray-200 text-sm leading-relaxed border-t border-white/20 pt-4 mt-2">
                                        {feature.description}
                                    </p>
                                    <Link to="/about" className="mt-4 flex items-center text-white text-xs font-bold uppercase tracking-widest gap-2 hover:text-gold-500 transition-colors">
                                        Learn More <ArrowRight className="w-3 h-3" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Hover Highlight Border */}
                        <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold-500/50 transition-colors duration-500 pointer-events-none z-30"></div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default WhyChooseUs;
