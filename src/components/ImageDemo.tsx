import React from 'react';
import { Image, Wind } from 'lucide-react';

const ImageDemo: React.FC = () => {
    return (
        <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-4">
                <Image className="w-6 h-6 text-indigo-500" />
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Image & Icon Demo</h2>
            </div>

            <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-300">
                    Responsive image placeholder using standard HTML img tag (optimized via Vite plugin in build).
                    Includes Lucide React icons.
                </p>

                <div className="aspect-video w-full bg-gray-200 rounded-lg overflow-hidden relative group">
                    <img
                        src="https://images.unsplash.com/photo-1707343843437-caacff5cfa74?q=80&w=1000&auto=format&fit=crop"
                        alt="Demo"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-white font-medium flex items-center gap-2">
                            <Wind className="w-5 h-5" />
                            Optimized
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageDemo;
