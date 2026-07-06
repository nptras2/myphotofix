import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ isLoading }) {
  useEffect(() => {
    if (isLoading) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isLoading]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-darkBg text-white"
        >
          <div className="relative flex flex-col items-center">
            {/* Futuristic floating container */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, rotate: -15 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="w-24 h-24 rounded-2xl border border-primaryAccent/30 flex items-center justify-center relative mb-6 shadow-glow-cyan overflow-hidden"
            >
              {/* Spinning outer rings */}
              <div className="absolute -inset-2 rounded-3xl border border-glowAccent/10 border-t-glowAccent/60 border-b-glowAccent/60 animate-spin duration-3000"></div>
              <div className="absolute inset-0 rounded-2xl border-t-2 border-r-2 border-primaryAccent animate-spin duration-1000"></div>
              
              <img 
                src="/logo.jpg" 
                alt="MyPhotoFix Logo" 
                className="w-full h-full rounded-2xl object-cover border border-primaryAccent/25"
              />
            </motion.div>
            
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-4xl font-extrabold tracking-widest text-white uppercase neon-text-glow font-sans"
            >
              MyPhoto<span className="text-primaryAccent font-light">Fix</span>
            </motion.h1>

            <motion.p
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 0.85 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-xs text-textSecondary font-light mt-2 tracking-[0.25em] uppercase text-center max-w-[320px]"
            >
              Transforming Memories Into Masterpieces
            </motion.p>

            {/* Glowing progress line */}
            <div className="w-48 h-[2px] bg-darkSecondary mt-8 rounded-full overflow-hidden relative">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-transparent via-primaryAccent to-transparent"
                style={{ willChange: "transform" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
