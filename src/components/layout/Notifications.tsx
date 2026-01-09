import React, { useRef, useEffect } from 'react';
import { useNotifications } from '../../context/NotificationContext';
import { Bell, Check, Package, Info, Star, X } from 'lucide-react';
import { cn } from '../../utils/cn';

interface NotificationsProps {
    isOpen: boolean;
    onClose: () => void;
}

const Notifications: React.FC<NotificationsProps> = ({ isOpen, onClose }) => {
    const { notifications, markAsRead, markAllAsRead } = useNotifications();
    const ref = useRef<HTMLDivElement>(null);

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, onClose]);

    const getIcon = (type: string) => {
        switch (type) {
            case 'order': return <Package className="w-4 h-4 text-blue-500" />;
            case 'promo': return <Star className="w-4 h-4 text-gold-500" />;
            default: return <Info className="w-4 h-4 text-gray-500" />;
        }
    };

    if (!isOpen) return null;

    return (
        <div ref={ref} className="absolute right-0 top-full mt-4 w-80 md:w-96 bg-zinc-900 border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50 origin-top-right animate-scale-in">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black/40 backdrop-blur-md">
                <h3 className="text-white font-serif font-medium">Notifications</h3>
                <div className="flex items-center gap-2">
                    <button onClick={markAllAsRead} className="text-xs text-gold-500 hover:text-gold-400 transition-colors flex items-center gap-1">
                        <Check className="w-3 h-3" /> Mark all read
                    </button>
                    <button onClick={onClose} className="text-gray-400 hover:text-white md:hidden">
                        <X className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* List */}
            <div className="max-h-[60vh] overflow-y-auto custom-scrollbar bg-black/80">
                {notifications.length > 0 ? (
                    notifications.map((n) => (
                        <div
                            key={n.id}
                            onClick={() => markAsRead(n.id)}
                            className={cn(
                                "p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group flex gap-3 items-start",
                                !n.read ? "bg-white/5" : "opacity-70"
                            )}
                        >
                            <div className="mt-1 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shrink-0">
                                {getIcon(n.type)}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className={cn("text-sm font-medium", !n.read ? "text-white" : "text-gray-400")}>{n.title}</h4>
                                    <span className="text-[10px] text-gray-500 whitespace-nowrap ml-2">{n.time}</span>
                                </div>
                                <p className="text-xs text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">{n.message}</p>
                            </div>
                            {!n.read && (
                                <span className="w-2 h-2 rounded-full bg-gold-500 mt-2 shrink-0"></span>
                            )}
                        </div>
                    ))
                ) : (
                    <div className="p-8 text-center text-gray-500">
                        <Bell className="w-8 h-8 mx-auto mb-3 opacity-20" />
                        <p className="text-sm">No notifications yet.</p>
                    </div>
                )}
            </div>

            <div className="p-2 bg-black/40 border-t border-white/10 text-center">
                <button className="text-[10px] text-gray-500 hover:text-white uppercase tracking-widest transition-colors">View All History</button>
            </div>
        </div>
    );
};

export default Notifications;
