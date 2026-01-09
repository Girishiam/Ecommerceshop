import React from 'react';
import { NavLink } from 'react-router-dom';
import { Instagram, Twitter, Facebook, ArrowRight, Dribbble } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-zinc-950 text-white pt-20 pb-10 border-t border-white/5">
            <div className="container max-w-7xl mx-auto px-6">

                {/* Main Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

                    {/* Column 1: Brand */}
                    <div className="space-y-6">
                        <NavLink to="/" className="block">
                            <span className="text-2xl font-serif font-bold tracking-tight">WHITE LIGHTING</span>
                        </NavLink>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Crafting exceptional spirits for the modern connoisseur.
                            Born from tradition, perfected by innovation.
                        </p>
                        <div className="flex items-center gap-4">
                            <SocialIcon icon={Instagram} />
                            <SocialIcon icon={Twitter} />
                            <SocialIcon icon={Facebook} />
                            <SocialIcon icon={Dribbble} />
                        </div>
                    </div>

                    {/* Column 2: Shop */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-gold-500">Shop</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><FooterLink to="/products/spirits">New Arrivals</FooterLink></li>
                            <li><FooterLink to="/products/spirits">Best Sellers</FooterLink></li>
                            <li><FooterLink to="/products/wine">Limited Editions</FooterLink></li>
                            <li><FooterLink to="/products/accessories">Gift Sets</FooterLink></li>
                            <li><FooterLink to="/products/accessories">Barware</FooterLink></li>
                        </ul>
                    </div>

                    {/* Column 3: Company */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-gold-500">Company</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><FooterLink to="/about">Our Story</FooterLink></li>
                            <li><FooterLink to="/locations">Visit Distillery</FooterLink></li>
                            <li><FooterLink to="/contact">Contact Concierge</FooterLink></li>
                            <li><FooterLink to="/careers">Careers</FooterLink></li>
                            <li><FooterLink to="/press">Press & Media</FooterLink></li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter */}
                    <div className="lg:pl-8">
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-gold-500">Join the Club</h4>
                        <p className="text-gray-400 text-sm mb-6">
                            Subscribe to receive priority access to limited releases and exclusive events.
                        </p>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="w-full bg-transparent border-b border-white/20 py-3 pr-12 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-gold-500 transition-colors"
                            />
                            <button className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-gold-500 hover:text-white transition-colors">
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-xs text-gray-600">
                        &copy; 2024 White Lighting Distillery. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6 text-xs text-gray-600">
                        <a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-gold-500 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-gold-500 transition-colors">Shipping & Returns</a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

// Helper Components
const FooterLink = ({ to, children }: { to: string, children: React.ReactNode }) => (
    <NavLink to={to} className="hover:text-white transition-colors duration-300 block w-fit">
        {children}
    </NavLink>
);

const SocialIcon = ({ icon: Icon }: { icon: any }) => (
    <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-gold-500 hover:text-white text-gray-400 transition-all duration-300">
        <Icon className="w-4 h-4" />
    </a>
);

export default Footer;
