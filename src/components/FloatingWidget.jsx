import React from 'react';
import { motion } from 'framer-motion';

export default function FloatingWidget({ onOpenOrder }) {
  const handleChatClick = () => {
    onOpenOrder("General Inquiry");
  };

  return (
    <div className="fixed bottom-24 left-4 sm:left-6 z-40 font-sans">
      {/* Floating Radar Button */}
      <motion.button
        onClick={handleChatClick}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_4px_25px_rgba(37,211,102,0.6)] relative group focus:outline-none cursor-pointer"
        aria-label="WhatsApp Chat"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 2.01 14.069.99 11.45.99c-5.438 0-9.863 4.37-9.867 9.801 0 1.73.457 3.41 1.32 4.937l-.98 3.577 3.724-.964zm11.335-5.54c-.26-.13-1.532-.756-1.766-.841-.235-.085-.407-.13-.578.13-.17.26-.66.84-.81 1.01-.15.17-.3.19-.56.06-.26-.13-1.1-.405-2.096-1.284-.775-.685-1.3-1.53-1.45-1.79-.15-.26-.015-.4.12-.53.12-.116.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.06-.13-.578-1.393-.792-1.907-.21-.5-.43-.43-.58-.44l-.49-.01c-.17 0-.45.06-.69.32-.24.26-.92.89-.92 2.18s.94 2.53 1.07 2.7c.13.17 1.85 2.826 4.48 3.962.62.27 1.11.43 1.48.55.63.2 1.2.17 1.65.1.5-.07 1.53-.62 1.74-1.22.2-.6.2-1.11.14-1.22-.06-.11-.23-.17-.49-.3z"/>
        </svg>
        
        {/* Radar concentric expand waves */}
        <span className="absolute inset-0 rounded-full border-2 border-[#25D366]/40 animate-ping opacity-70 pointer-events-none" />
      </motion.button>
    </div>
  );
}
