import React, { useState } from 'react';
import { MapPin, Phone, Clock, ArrowRight, Navigation } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';

const locations = [
    {
        id: 1,
        city: "New York",
        subtitle: "The Flagship",
        address: "155 Mercer Street, SoHo, NY 10012",
        phone: "+1 (212) 555-0199",
        hours: "Mon-Sun: 11am - 9pm",
        image: "/assets/images/product5.webp", // Fallback/Decorative
        mapUrl: "https://maps.google.com/maps?q=155+Mercer+Street+New+York&t=&z=15&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: 2,
        city: "London",
        subtitle: "Distillery & Tasting",
        address: "148 Shoreditch High St, London E1 6JE",
        phone: "+44 20 7946 0000",
        hours: "Tue-Sat: 12pm - 11pm",
        image: "/assets/images/product6.webp",
        mapUrl: "https://maps.google.com/maps?q=Shoreditch+High+St+London&t=&z=15&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: 3,
        city: "Tokyo",
        subtitle: "The Reserve Lounge",
        address: "5-3-1 Ginza, Chuo City, Tokyo 104-0061",
        phone: "+81 3-1234-5678",
        hours: "Mon-Sun: 2pm - 12am",
        image: "/assets/images/product7.webp",
        mapUrl: "https://maps.google.com/maps?q=Ginza+Tokyo&t=&z=15&ie=UTF8&iwloc=&output=embed"
    }
];

const StoreLocations: React.FC = () => {
    const [activeLocation, setActiveLocation] = useState(locations[0]);

    return (
        <section className="py-24 bg-zinc-950 border-t border-white/5 relative overflow-hidden">
            <div className="container max-w-7xl mx-auto px-6 relative z-10">

                <div className="text-center mb-16">
                    <span className="text-gold-500 font-semibold tracking-widest text-xs uppercase mb-3 block">Global Presence</span>
                    <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Visit Our <span className="italic text-gold-500">Boutiques</span></h2>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">

                    {/* Left Side: Location Details & Selector */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        {/* Tab Selector - Vertical Stack on Mobile & Desktop to prevent scrolling issues */}
                        <div className="flex flex-col gap-2 p-1 bg-white/5 rounded-xl border border-white/5">
                            {locations.map((loc) => (
                                <button
                                    key={loc.id}
                                    onClick={() => setActiveLocation(loc)}
                                    className={cn(
                                        "w-full text-left px-6 py-4 rounded-lg transition-all duration-300 flex items-center justify-between group",
                                        activeLocation.id === loc.id
                                            ? "bg-gold-500 text-black shadow-lg"
                                            : "text-gray-400 hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    <div>
                                        <span className={cn("block font-serif text-lg font-medium", activeLocation.id === loc.id ? "text-black" : "text-white")}>
                                            {loc.city}
                                        </span>
                                        <span className={cn("text-xs opacity-70 uppercase tracking-wider", activeLocation.id === loc.id ? "text-black" : "text-gray-500")}>
                                            {loc.subtitle}
                                        </span>
                                    </div>
                                    <ArrowRight className={cn("w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300", activeLocation.id === loc.id ? "opacity-100 translate-x-0" : "group-hover:opacity-50")} />
                                </button>
                            ))}
                        </div>

                        {/* Active Details Card */}
                        <div className="bg-zinc-900 border border-white/10 p-8 rounded-2xl shadow-xl mt-4 lg:mt-auto">
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <MapPin className="w-5 h-5 text-gold-500 mt-1 shrink-0" />
                                    <div>
                                        <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-1">Address</h4>
                                        <p className="text-gray-400 text-sm leading-relaxed">{activeLocation.address}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Clock className="w-5 h-5 text-gold-500 mt-1 shrink-0" />
                                    <div>
                                        <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-1">Hours</h4>
                                        <p className="text-gray-400 text-sm">{activeLocation.hours}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Phone className="w-5 h-5 text-gold-500 mt-1 shrink-0" />
                                    <div>
                                        <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-1">Contact</h4>
                                        <p className="text-gray-400 text-sm">{activeLocation.phone}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8 pt-6 border-t border-white/5">
                                <Button
                                    onClick={() => window.open(activeLocation.mapUrl, '_blank')}
                                    className="w-full bg-white text-black hover:bg-gray-200 border-none"
                                >
                                    <Navigation className="w-4 h-4 mr-2" /> Get Directions
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Map */}
                    <div className="lg:col-span-8 h-[300px] md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative group order-first lg:order-last">
                        <iframe
                            title="Store Location"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            loading="lazy"
                            allowFullScreen
                            src={activeLocation.mapUrl}
                            className="w-full h-full opacity-90 transition-opacity duration-500"
                        ></iframe>
                        {/* Decorative Corner Borders */}
                        <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-gold-500/50 rounded-tr-lg"></div>
                        <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-gold-500/50 rounded-bl-lg"></div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default StoreLocations;
