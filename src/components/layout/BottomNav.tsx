import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ShoppingBag, User, Compass } from 'lucide-react';
import { cn } from '../../utils/cn';

const BottomNav: React.FC = () => {
    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-xl border-t border-white/10 px-6 py-3 lg:hidden safe-area-bottom">
            <div className="flex items-center justify-between max-w-sm mx-auto">

                <NavLink
                    to="/"
                    className={({ isActive }) => cn(
                        "flex flex-col items-center gap-1 transition-colors",
                        isActive ? "text-gold-500" : "text-gray-500 hover:text-white"
                    )}
                    aria-label="Home"
                >
                    <Home className="w-6 h-6" />
                    <span className="text-[10px] font-medium tracking-wide">Home</span>
                </NavLink>

                <NavLink
                    to="/products"
                    className={({ isActive }) => cn(
                        "flex flex-col items-center gap-1 transition-colors",
                        isActive ? "text-gold-500" : "text-gray-500 hover:text-white"
                    )}
                    aria-label="Shop"
                >
                    <ShoppingBag className="w-6 h-6" />
                    <span className="text-[10px] font-medium tracking-wide">Shop</span>
                </NavLink>

                {/* Explore/Search or just Search? User said "Explore" opens from right. 
                    Let's make a center SEARCH action here or keep it navigation. 
                    User asked for "without login/signup will be as like the deskop version".
                    Let's stick to standard nav items. 
                */}
                <NavLink
                    to="/about"
                    className={({ isActive }) => cn(
                        "flex flex-col items-center gap-1 transition-colors",
                        isActive ? "text-gold-500" : "text-gray-500 hover:text-white"
                    )}
                    aria-label="Our Story"
                >
                    <Compass className="w-6 h-6" />
                    <span className="text-[10px] font-medium tracking-wide">Story</span>
                </NavLink>

                <NavLink
                    to="/contact"
                    className={({ isActive }) => cn(
                        "flex flex-col items-center gap-1 transition-colors",
                        isActive ? "text-gold-500" : "text-gray-500 hover:text-white"
                    )}
                    aria-label="Contact Us"
                >
                    <User className="w-6 h-6" />
                    <span className="text-[10px] font-medium tracking-wide">Contact</span>
                </NavLink>

            </div>
        </nav>
    );
};

export default BottomNav;
