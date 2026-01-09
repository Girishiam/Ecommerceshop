import React from 'react';
import { MapPin, Clock, Phone, ArrowRight, Navigation } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';
import Newsletter from '../components/home/Newsletter';

const locations = [
    {
        id: 1,
        name: "The Main Distillery",
        type: "Production & Tours",
        address: "128 Distiller's Way, Nashville, TN 37203",
        phone: "+1 (615) 555-0128",
        email: "tours@wlighting.com",
        hours: {
            weekdays: "10:00 AM - 6:00 PM",
            weekends: "11:00 AM - 8:00 PM"
        },
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
        description: "Experience the magic where it all begins. Join us for guided tours, tastings of our reserve collections, and exclusive barrel-pick events."
    },
    {
        id: 2,
        name: "Downtown Tasting Room",
        type: "Lounge & Retail",
        address: "404 Broadway, Nashville, TN 37203",
        phone: "+1 (615) 555-0404",
        email: "downtown@wlighting.com",
        hours: {
            weekdays: "12:00 PM - 10:00 PM",
            weekends: "12:00 PM - 12:00 AM"
        },
        image: "https://images.unsplash.com/photo-1574096079513-d8259960295f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
        description: "Located in the heart of the city, our tasting room offers a sophisticated escape. Enjoy signature cocktails and purchase our full range of spirits."
    }
];

const Locations: React.FC = () => {
    return (
        <div className="bg-white dark:bg-black min-h-screen">

            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1527281400683-1aae777175f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
                        alt="Distillery Interior"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60" />
                </div>

                <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm block mb-4"
                    >
                        Visit Us
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="font-serif text-5xl md:text-7xl text-white mb-6"
                    >
                        Our <span className="text-gold-500 italic">Locations</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-300 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto"
                    >
                        From the copper stills of our main distillery to the velvet lounges of our tasting rooms, come experience the spirit of W Lighting.
                    </motion.p>
                </div>
            </section>

            {/* Locations List */}
            <section className="py-24 px-6">
                <div className="container max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {locations.map((location, index) => (
                            <motion.div
                                key={location.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="group"
                            >
                                <div className="relative h-[400px] mb-8 overflow-hidden rounded-sm">
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500 z-10" />
                                    <img
                                        src={location.image}
                                        alt={location.name}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                    />
                                    <div className="absolute top-6 left-6 z-20">
                                        <span className="bg-white/90 backdrop-blur-sm px-4 py-2 text-xs font-bold tracking-widest uppercase text-black">
                                            {location.type}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <h2 className="font-serif text-3xl text-gray-900 dark:text-white mb-2">{location.name}</h2>
                                        <p className="text-gray-600 dark:text-gray-400 font-light leading-relaxed">
                                            {location.description}
                                        </p>
                                    </div>

                                    <div className="space-y-4 border-t border-gray-200 dark:border-white/10 pt-6">
                                        <div className="flex items-start gap-4">
                                            <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0 mt-1" />
                                            <div>
                                                <p className="text-gray-900 dark:text-white font-medium mb-1">Address</p>
                                                <p className="text-gray-500 dark:text-gray-400 text-sm">{location.address}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <Clock className="w-5 h-5 text-gold-500 flex-shrink-0 mt-1" />
                                            <div>
                                                <p className="text-gray-900 dark:text-white font-medium mb-1">Hours</p>
                                                <p className="text-gray-500 dark:text-gray-400 text-sm">Mon-Fri: {location.hours.weekdays}</p>
                                                <p className="text-gray-500 dark:text-gray-400 text-sm">Sat-Sun: {location.hours.weekends}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <Phone className="w-5 h-5 text-gold-500 flex-shrink-0 mt-1" />
                                            <div>
                                                <p className="text-gray-900 dark:text-white font-medium mb-1">Contact</p>
                                                <p className="text-gray-500 dark:text-gray-400 text-sm">{location.phone}</p>
                                                <p className="text-gray-500 dark:text-gray-400 text-sm">{location.email}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 flex gap-4">
                                        <Button variant="primary" className="flex-1">
                                            Book a Tour <ArrowRight className="w-4 h-4 ml-2" />
                                        </Button>
                                        <Button variant="outline" className="flex-1 gap-2">
                                            <Navigation className="w-4 h-4" /> Get Directions
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Map Placeholder Block - for visual balance */}
            <section className="h-[400px] w-full bg-gray-100 dark:bg-white/5 relative flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/-86.7816,36.1627,12,0/1200x400?access_token=Pk.eyJ1IjoiZXhhbXBsZSJsIjoiY2phNXJ5eG5qMGw1aTJ3b25rYjVteG5zIn0.XXX')] opacity-50 bg-cover bg-center grayscale filter contrast-125 hover:grayscale-0 transition-all duration-700"></div>
                <div className="z-10 bg-white dark:bg-black p-8 max-w-md text-center shadow-2xl border border-gold-500/30">
                    <MapPin className="w-12 h-12 text-gold-500 mx-auto mb-4" />
                    <h3 className="font-serif text-2xl text-gray-900 dark:text-white mb-2">Find Us on the Map</h3>
                    <p className="text-gray-500 mb-6">Explore our locations across Tennessee.</p>
                    <Button variant="outline" className="w-full">Open Interactive Map</Button>
                </div>
            </section>

            {/* Newsletter */}
            <Newsletter />
        </div >
    );
};

export default Locations;
