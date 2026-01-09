import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const SocialSidebar: React.FC = () => {
    return (
        <div className="fixed top-1/2 right-0 -translate-y-1/2 z-50 hidden md:flex flex-col gap-4 p-4">

            <SocialLink
                icon={Facebook}
                label="Facebook"
                href="#"
                color="group-hover:text-blue-500"
            />

            <SocialLink
                icon={Instagram}
                label="Instagram"
                href="#"
                color="group-hover:text-pink-500"
            />

            <SocialLink
                icon={Twitter}
                label="Twitter"
                href="#"
                color="group-hover:text-sky-400"
            />

        </div>
    );
};

const SocialLink = ({ icon: Icon, label, href, color }: { icon: any, label: string, href: string, color: string }) => (
    <a
        href={href}
        className="group relative p-3 bg-zinc-900/80 backdrop-blur-md border border-white/10 rounded-xl text-gray-400 hover:text-white hover:border-white/30 transition-all duration-300 hover:-translate-x-1 shadow-2xl"
        aria-label={label}
    >
        <Icon className={`w-5 h-5 transition-colors duration-300 ${color}`} />

        {/* Tooltip */}
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1 bg-zinc-900 border border-white/10 rounded-lg text-xs font-medium text-white opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap">
            {label}
        </span>
    </a>
);

export default SocialSidebar;
