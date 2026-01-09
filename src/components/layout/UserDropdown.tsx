import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Heart, ShoppingBag, LogOut, ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useNavigate } from 'react-router-dom';

const UserDropdown: React.FC = () => {
    const { user, logout, openModal } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleAction = (action: () => void) => {
        action();
        setIsOpen(false);
    };

    if (!user) return null;

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 group focus:outline-none"
            >
                <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center text-black font-serif font-bold transition-transform group-hover:scale-105">
                    {user.avatar ? (
                        <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
                    ) : (
                        user.name.charAt(0).toUpperCase()
                    )}
                </div>
                <ChevronDown className={cn("w-4 h-4 text-gray-300 transition-transform duration-300", isOpen && "rotate-180 text-white")} />
            </button>

            <div className={cn(
                "absolute top-full right-0 mt-3 w-56 glass rounded-xl border border-white/20 shadow-2xl overflow-hidden transition-all duration-300 origin-top-right z-50",
                isOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
            )}>
                <div className="p-4 border-b border-white/10 bg-black/20">
                    <p className="text-white font-medium truncate">{user.name}</p>
                    <p className="text-xs text-gray-400 truncate">{user.email}</p>
                </div>

                <div className="py-2 bg-black/40">
                    <button onClick={() => handleAction(() => openModal('profile'))} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors text-left">
                        <User className="w-4 h-4" /> My Profile
                    </button>
                    <button onClick={() => handleAction(() => navigate('/orders'))} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors text-left">
                        <ShoppingBag className="w-4 h-4" /> My Orders
                    </button>
                    <button onClick={() => handleAction(() => navigate('/favorites'))} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors text-left">
                        <Heart className="w-4 h-4" /> My Favorites
                    </button>
                </div>

                <div className="py-2 border-t border-white/10 bg-black/40">
                    <button onClick={() => handleAction(logout)} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors text-left">
                        <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UserDropdown;
