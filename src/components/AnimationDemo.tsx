import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

const AnimationDemo: React.FC = () => {
  const gsapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gsapRef.current) {
      gsap.to(gsapRef.current, {
        rotation: 360,
        x: 100,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
      });
    }
  }, []);

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Animation Demo</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Framer Motion Section */}
        <div className="flex flex-col items-center p-4 bg-gray-50 rounded-lg dark:bg-gray-700">
          <h3 className="mb-4 text-lg font-semibold text-gray-700 dark:text-gray-200">Framer Motion</h3>
          <motion.div
            className="w-20 h-20 bg-blue-500 rounded-lg shadow-md"
            animate={{
              scale: [1, 1.2, 1.2, 1, 1],
              rotate: [0, 0, 180, 180, 0],
              borderRadius: ["10%", "10%", "50%", "50%", "10%"]
            }}
            transition={{
              duration: 2,
              ease: "easeInOut",
              times: [0, 0.2, 0.5, 0.8, 1],
              repeat: Infinity,
              repeatDelay: 1
            }}
          />
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">Scaling & Rotating Box</p>
        </div>

        {/* GSAP Section */}
        <div className="flex flex-col items-center p-4 bg-gray-50 rounded-lg dark:bg-gray-700 overflow-hidden">
          <h3 className="mb-4 text-lg font-semibold text-gray-700 dark:text-gray-200">GSAP</h3>
          <div 
            ref={gsapRef}
            className="w-20 h-20 bg-green-500 rounded-lg shadow-md"
          ></div>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">GSAP Rotation & X-Axis Move</p>
        </div>
      </div>
    </div>
  );
};

export default AnimationDemo;
