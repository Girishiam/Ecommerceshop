import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Heart, Search, Bell } from 'lucide-react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';
import { useShop } from '../../context/ShopContext';
import { useNotifications } from '../../context/NotificationContext';
import UserDropdown from './UserDropdown';
import Notifications from './Notifications';
import BottomNav from './BottomNav';
import ExploreDrawer from './ExploreDrawer';

const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isExploreOpen, setIsExploreOpen] = useState(false); // Replaces isMenuOpen
    const [isNotifOpen, setIsNotifOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const isHome = location.pathname === '/';
    const { isAuthenticated, openModal } = useAuth();
    const { cartCount, wishlist } = useShop();
    const { unreadCount } = useNotifications();

    // Search State
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Prevent scroll when menu is open
    useEffect(() => {
        if (isExploreOpen) document.body.style.overflow = 'hidden';
        else document.body.style.overflow = 'unset';
        return () => { document.body.style.overflow = 'unset'; };
    }, [isExploreOpen]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            setIsSearchOpen(false);
            navigate('/products');
        }
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Our Products', path: '/products' },
        { name: 'Our Story', path: '/about' },
        { name: 'Reviews', path: '/reviews' },
        { name: 'Locations', path: '/locations' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b border-transparent",
                    isScrolled ? "bg-black/80 backdrop-blur-md py-4 border-white/10" : "bg-transparent py-4 md:py-6"
                )}
            >
                <div className="container max-w-7xl mx-auto px-6 flex items-center justify-between">

                    {/* Logo */}
                    <NavLink to="/" className="flex flex-col items-center gap-1 relative z-10 group">
                        <img
                            src="/assets/images/logo.webp"
                            alt="White Lighting"
                            className="h-8 md:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="hidden md:block font-serif text-[10px] md:text-xs text-white tracking-[0.2em] font-medium group-hover:text-gold-500 transition-colors uppercase whitespace-nowrap">
                            W Lighting Distillery
                        </span>
                    </NavLink>

                    {/* Desktop Nav */}
                    <nav className="hidden xl:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) => cn(
                                    "text-sm font-medium tracking-wide transition-all duration-300 hover:text-gold-500 relative py-2 whitespace-nowrap",
                                    isActive ? "text-gold-500" : (isScrolled || !isHome ? "text-gray-300" : "text-white/80")
                                )}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden xl:flex items-center gap-6">
                        <button
                            onClick={() => setIsSearchOpen(true)}
                            className={cn(
                                "transition-colors hover:text-gold-500",
                                isScrolled || !isHome ? "text-current" : "text-white"
                            )}
                            aria-label="Open Search"
                        >
                            <Search className="w-5 h-5" />
                        </button>

                        <div className="flex items-center gap-4 border-r border-white/10 pr-6 mr-2 relative">
                            <div className="relative">
                                <button
                                    onClick={() => setIsNotifOpen(!isNotifOpen)}
                                    className={cn("relative group hover:text-gold-500 transition-colors p-1", isScrolled || !isHome ? "text-current" : "text-white")}
                                    aria-label="Toggle Notifications"
                                >
                                    <Bell className="w-5 h-5" />
                                    {unreadCount > 0 && (
                                        <span className="absolute top-0 right-0 bg-red-500 text-white text-[8px] font-bold h-3 w-3 rounded-full flex items-center justify-center border border-black">
                                            {unreadCount}
                                        </span>
                                    )}
                                </button>
                                <Notifications isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
                            </div>

                            <NavLink to="/favorites" className={cn("relative group hover:text-gold-500 transition-colors", isScrolled || !isHome ? "text-current" : "text-white")} aria-label="View Favorites">
                                <Heart className="w-5 h-5" />
                                {wishlist.length > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                                        {wishlist.length}
                                    </span>
                                )}
                            </NavLink>
                            <NavLink to="/cart" className={cn("relative group hover:text-gold-500 transition-colors", isScrolled || !isHome ? "text-current" : "text-white")} aria-label="View Cart">
                                <ShoppingBag className="w-5 h-5" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}
                            </NavLink>
                        </div>

                        {isAuthenticated ? (
                            <UserDropdown />
                        ) : (
                            <div className="flex items-center gap-4">
                                <button onClick={() => openModal('login')} className="text-white hover:text-gold-500">Log in</button>
                                <Button onClick={() => openModal('signup')} variant="primary" size="sm" className="bg-white text-black hover:bg-gray-200 border-none px-6 rounded-full">Sign Up</Button>
                            </div>
                        )}
                    </div>

                    {/* Mobile Top Right Header (Icons + Explore) */}
                    <div className="flex items-center gap-4 xl:hidden">

                        {/* Persistent Mobile Icons (Use theme aware colors) */}
                        <div className="flex items-center gap-4 mr-2">
                            <NavLink to="/favorites" className={cn("relative transition-colors", isScrolled || !isHome ? "text-black dark:text-white" : "text-white")}>
                                <Heart className="w-5 h-5" />
                                {wishlist.length > 0 && (
                                    <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] font-bold h-3.5 w-3.5 rounded-full flex items-center justify-center">
                                        {wishlist.length}
                                    </span>
                                )}
                            </NavLink>

                            <NavLink to="/cart" className={cn("relative transition-colors", isScrolled || !isHome ? "text-black dark:text-white" : "text-white")}>
                                <ShoppingBag className="w-5 h-5" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] font-bold h-3.5 w-3.5 rounded-full flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}
                            </NavLink>
                        </div>

                        {/* Explore Trigger (Menu) */}
                        <button
                            onClick={() => setIsExploreOpen(true)}
                            aria-label="Open Explore Menu"
                            className={cn(
                                "flex items-center gap-2 group transition-colors",
                                isScrolled || !isHome ? "text-black dark:text-white" : "text-white"
                            )}
                        >
                            <span className="text-xs font-bold uppercase tracking-widest hidden sm:block">Explore</span>
                            <Menu className="w-6 h-6 group-hover:text-gold-500 transition-colors" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Explore Drawer (Mobile Right Side) */}
            <ExploreDrawer isOpen={isExploreOpen} onClose={() => setIsExploreOpen(false)} />

            {/* Bottom Navigation (Mobile Fixed) */}
            <BottomNav />

            {/* Search Overlay */}
            {isSearchOpen && (
                <div className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[70] flex items-center justify-center animate-fade-in">
                    <button
                        onClick={() => setIsSearchOpen(false)}
                        className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
                    >
                        <X className="w-8 h-8" />
                    </button>
                    <div className="w-full max-w-2xl px-6">
                        <form onSubmit={handleSearch} className="relative">
                            <input
                                type="text"
                                autoFocus
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search for spirits..."
                                className="w-full bg-transparent border-b-2 border-white/20 text-3xl md:text-5xl font-serif text-white py-4 focus:outline-none focus:border-gold-500 placeholder-white/20 transition-colors text-center"
                            />
                            <p className="text-center text-gray-500 mt-4 text-sm uppercase tracking-widest">Press Enter to Search</p>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
