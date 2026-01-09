import React from 'react';
import { ArrowRight, Globe, Award, Users } from 'lucide-react';
import { Button } from '../components/ui/Button';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Newsletter from '../components/home/Newsletter';

const About: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black pt-32 transition-colors duration-300">

            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-20">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center bg-fixed opacity-60"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-50 dark:from-black via-transparent to-transparent"></div>

                <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                    <span className="text-gold-500 font-bold tracking-[0.2em] text-sm uppercase mb-4 block animate-fade-in">Established 1984</span>
                    <h1 className="font-serif text-5xl md:text-7xl text-gray-900 dark:text-white mb-6 leading-tight animate-fade-in-up">
                        Refining the Art of <span className="italic text-gold-500">Distillation</span>
                    </h1>
                    <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto animate-fade-in-up delay-100">
                        White Lighting is not just a distillery; it is a commitment to perfection. We blend centuries-old traditions with modern innovation to create spirits that define excellence.
                    </p>
                </div>
            </section>

            {/* Stats Grid */}
            <section className="container max-w-7xl mx-auto px-6 mb-32">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                        { icon: Globe, label: "Countries Served", value: "45+" },
                        { icon: Award, label: "Awards Won", value: "120+" },
                        { icon: Users, label: "Master Distillers", value: "12" },
                        { icon: ArrowRight, label: "Years of Legacy", value: "40" }
                    ].map((stat, idx) => (
                        <div key={idx} className="text-center p-8 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl hover:border-gold-500/50 transition-colors">
                            <stat.icon className="w-8 h-8 text-gold-500 mx-auto mb-4" />
                            <h3 className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-2">{stat.value}</h3>
                            <p className="text-sm text-gray-500 uppercase tracking-widest">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Our Story */}
            <section className="container max-w-7xl mx-auto px-6 mb-32">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <div className="aspect-[4/5] rounded-none overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?q=80&w=2574&auto=format&fit=crop" alt="Distillery" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold-500 hidden md:flex items-center justify-center p-8 z-20">
                            <p className="font-serif text-2xl text-black font-bold leading-tight">
                                "We don't chase trends. We chase perfection."
                            </p>
                        </div>
                    </div>
                    <div>
                        <span className="text-gold-500 font-bold tracking-widest text-sm uppercase mb-4 block">Our Philosophy</span>
                        <h2 className="font-serif text-4xl text-gray-900 dark:text-white mb-6">Purity in Every Drop</h2>
                        <div className="space-y-6 text-gray-600 dark:text-gray-400 font-light leading-relaxed">
                            <p>
                                Founded in the misty highlands, our journey began with a simple question: "What does the perfect spirit taste like?" The answer took us around the world, sourcing non-GMO grains from the prairies of Canada, glacial water from Norway, and rare botanicals from the Himalayas.
                            </p>
                            <p>
                                Today, White Lighting stands as a beacon of quality. We believe that true luxury lies in transparency and sustainability. Every bottle is a testament to the hands that crafted it, from the farmer to the master blender.
                            </p>
                        </div>
                        <Button className="mt-8 bg-white dark:bg-white text-black hover:bg-gold-500 border-none">
                            Meet the Team <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <WhyChooseUs />

            {/* Newsletter */}
            <Newsletter />
        </div>
    );
};

export default About;
