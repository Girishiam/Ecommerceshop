import React from 'react';

const PageLoader: React.FC = () => {
    return (
        <div className="h-[60vh] w-full flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="w-10 h-10 border-2 border-white/10 border-t-gold-500 rounded-full animate-spin" />
                <p className="text-xs text-gray-500 font-medium uppercase tracking-widest animate-pulse">Loading...</p>
            </div>
        </div>
    );
};

export default PageLoader;
