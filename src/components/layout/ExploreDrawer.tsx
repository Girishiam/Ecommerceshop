import React from 'react';
import { NavLink } from 'react-router-dom';
import { X, ChevronRight, MapPin, Phone, Star, Instagram, Facebook, Twitter, User } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';

interface ExploreDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

const ExploreDrawer: React.FC<ExploreDrawerProps> = ({ isOpen, onClose }) => {
    const { isAuthenticated, openModal } = useAuth();

    const links = [
        { name: 'Home', path: '/' },
        { name: 'Our Collection', path: '/products' },
        { name: 'Our Story', path: '/about' },
        { name: 'Reviews', path: '/reviews' },
        { name: 'Locations', path: '/locations' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <>
            {/* Backdrop */}
            <div
                className={cn(
                    "fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-300 lg:hidden",
                    isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                )}
                onClick={onClose}
            />

            {/* Drawer */}
            <div className={cn(
                "fixed inset-y-0 right-0 w-[85%] max-w-sm bg-zinc-950/98 border-l border-white/10 z-[70] shadow-2xl transition-transform duration-500 ease-out transform lg:hidden flex flex-col",
                isOpen ? "translate-x-0" : "translate-x-full"
            )}>

                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/10">
                    <span className="font-serif text-xl text-white tracking-wide">Explore</span>
                    <button onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/10">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8">

                    {/* Navigation Links */}
                    <nav className="flex flex-col gap-2">
                        {links.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                onClick={onClose}
                                className={({ isActive }) => cn(
                                    "group flex items-center justify-between py-3 px-4 rounded-lg transition-all duration-300",
                                    isActive ? "bg-white/10 text-gold-500" : "text-gray-300 hover:bg-white/5 hover:text-white"
                                )}
                            >
                                {({ isActive }) => (
                                    <>
                                        <span className="font-medium tracking-wide text-lg">{link.name}</span>
                                        <ChevronRight className={cn("w-4 h-4 transition-transform group-hover:translate-x-1", isActive ? "text-gold-500" : "text-gray-600")} />
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Quick Info */}
                    <div className="space-y-4 pt-6 border-t border-white/10">
                        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Quick Links</h4>
                        <NavLink to="/favorites" onClick={onClose} className="flex items-center gap-3 text-gray-400 hover:text-gold-500 transition-colors">
                            <Star className="w-4 h-4" /> My Wishlist
                        </NavLink>
                        <NavLink to="/locations" onClick={onClose} className="flex items-center gap-3 text-gray-400 hover:text-gold-500 transition-colors">
                            <MapPin className="w-4 h-4" /> Find a Store
                        </NavLink>
                        <NavLink to="/contact" onClick={onClose} className="flex items-center gap-3 text-gray-400 hover:text-gold-500 transition-colors">
                            <Phone className="w-4 h-4" /> Support
                        </NavLink>
                    </div>

                </div>

                {/* Footer / Auth */}
                <div className="p-6 border-t border-white/10 bg-black/50">
                    {!isAuthenticated ? (
                        <div className="grid grid-cols-2 gap-4">
                            <Button onClick={() => { openModal('login'); onClose(); }} variant="outline" className="w-full justify-center">
                                Log In
                            </Button>
                            <Button onClick={() => { openModal('signup'); onClose(); }} className="w-full justify-center bg-gold-500 text-black hover:bg-gold-400 border-none">
                                Sign Up
                            </Button>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center text-black font-serif font-bold">
                                    {/* User Avatar or Initial - assuming user object availability or simple placeholder */}
                                    <User className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-white font-medium">My Account</p>
                                    <p className="text-xs text-gray-500">Manage your profile</p>
                                </div>
                            </div>
                            <Button onClick={() => { openModal('profile'); onClose(); }} variant="outline" className="w-full justify-center">
                                View Profile
                            </Button>
                        </div>
                    )}

                    {/* Socials */}
                    <div className="flex justify-center gap-6 mt-6">
                        <a href="#" className="text-gray-500 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                    </div>
                </div>

            </div>
        </>
    );
};

export default ExploreDrawer;
