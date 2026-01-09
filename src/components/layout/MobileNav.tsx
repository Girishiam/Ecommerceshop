import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, Compass, ShoppingCart, User } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';

interface MobileNavProps {
    cartCount: number;
}

const MobileNav: React.FC<MobileNavProps> = ({ cartCount }) => {

    return (
        <>
            {/* Top Header */}
            <header className="fixed top-0 inset-x-0 z-50 h-16 glass px-4 flex items-center justify-between md:hidden">
                <img
                    src="/assets/images/logo.webp"
                    alt="Logo"
                    className="h-8 w-auto invert-on-light"
                />

                <div className="flex items-center gap-3">

                    <NavLink to="/signup">
                        <Button size="sm" className="h-8 px-4 text-xs rounded-full bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 border-none">
                            Sign Up
                        </Button>
                    </NavLink>
                </div>
            </header>

            {/* Bottom Navigation */}
            <nav className="fixed bottom-0 inset-x-0 z-50 h-20 glass border-t border-gray-200 dark:border-white/10 md:hidden pb-safe">
                <ul className="grid grid-cols-5 h-full items-start pt-3">
                    <li>
                        <NavLink
                            to="/"
                            className={({ isActive }) => cn(
                                "flex flex-col items-center gap-1 text-xs font-medium transition-colors",
                                isActive ? "text-indigo-600 dark:text-indigo-400" : "text-gray-500 dark:text-gray-400"
                            )}
                        >
                            <Home className="w-6 h-6" />
                            <span>Home</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/products"
                            className={({ isActive }) => cn(
                                "flex flex-col items-center gap-1 text-xs font-medium transition-colors",
                                isActive ? "text-indigo-600 dark:text-indigo-400" : "text-gray-500 dark:text-gray-400"
                            )}
                        >
                            <Search className="w-6 h-6" />
                            <span>Search</span>
                        </NavLink>
                    </li>

                    {/* Center Action Button */}
                    <li className="-mt-8">
                        <NavLink to="/explore" className="flex flex-col items-center">
                            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 text-white transform transition-transform active:scale-95">
                                <Compass className="w-7 h-7" />
                            </div>
                            <span className="mt-1 text-xs font-medium text-gray-500 dark:text-gray-400">Explore</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/cart"
                            className={({ isActive }) => cn(
                                "flex flex-col items-center gap-1 text-xs font-medium transition-colors relative",
                                isActive ? "text-indigo-600 dark:text-indigo-400" : "text-gray-500 dark:text-gray-400"
                            )}
                        >
                            <div className="relative">
                                <ShoppingCart className="w-6 h-6" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                                        {cartCount}
                                    </span>
                                )}
                            </div>
                            <span>Cart</span>
                        </NavLink>
                    </li>

                    <li>
                        <button
                            className="w-full flex flex-col items-center gap-1 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-indigo-600 transition-colors"
                        >
                            <User className="w-6 h-6" />
                            <span>Profile</span>
                        </button>
                    </li>
                </ul>
            </nav>
        </>
    );
};

export default MobileNav;
