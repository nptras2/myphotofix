import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="inline-block text-primaryAccent shrink-0">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

export default function Navbar({ onOpenOrder }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const location = useLocation();

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Before & After", path: "/before-after" },
    { name: "Contact", path: "/contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 font-sans h-20 flex items-center ${
      scrolled 
        ? "bg-darkBg/90 border-b border-primaryAccent/10 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.4)]" 
        : "bg-darkBg/50 border-b border-white/5 backdrop-blur-md"
    }`}>

      <div className="w-full max-w-[1280px] mx-auto px-6 flex justify-between items-center relative h-full">
        {/* Left Side: Logo */}
        <Link 
          to="/" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <span className="w-10 h-10 rounded-xl bg-gradient-to-r from-primaryAccent to-glowAccent flex items-center justify-center text-darkBg font-black text-lg shadow-sm">
            EV
          </span>
          <span className="text-lg font-extrabold tracking-wider text-white">
            EditVerse <span className="text-primaryAccent">Studio</span>
          </span>
        </Link>

        {/* Center: Center links to subpages */}
        <div className="hidden lg:flex items-center justify-center gap-6 absolute left-1/2 -translate-x-1/2">
          {menuItems.map((item, idx) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={idx}
                to={item.path}
                className={`px-1 py-1 text-[11px] font-bold tracking-widest uppercase transition-all relative ${
                  isActive 
                    ? "text-white" 
                    : "text-textSecondary hover:text-white"
                }`}
              >
                <span>{item.name}</span>
                {isActive && (
                  <span className="absolute bottom-[-6px] left-0 right-0 h-[2px] bg-primaryAccent rounded-full shadow-[0_0_8px_rgba(255,106,0,0.8)]" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Side: Action CTA */}
        <div className="hidden lg:flex items-center gap-6 shrink-0">
          <Link 
            to="/admin" 
            className="text-[11px] uppercase font-bold tracking-widest text-white/40 hover:text-primaryAccent transition-colors"
          >
            Admin
          </Link>
          
          <a
            href="tel:+919100920018"
            className="flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase font-black tracking-wider text-white hover:text-primaryAccent transition-all duration-300 cursor-pointer font-mono px-3.5 py-1.5 border border-primaryAccent/15 bg-primaryAccent/5 rounded-full shadow-[0_0_12px_rgba(255,106,0,0.12)] hover:border-primaryAccent/40 hover:shadow-[0_0_16px_rgba(255,106,0,0.25)]"
          >
            <PhoneIcon />
            <span>+91 91009 20018</span>
          </a>
        </div>

        {/* Mobile Toggle Trigger */}
        <div className="flex items-center gap-4 lg:hidden">
          <Link 
            to="/admin" 
            className="text-[10px] uppercase font-bold tracking-widest text-white/40 hover:text-primaryAccent transition-colors"
          >
            Admin
          </Link>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-textSecondary hover:text-primaryAccent p-2 rounded-xl hover:bg-white/5 transition-colors focus:outline-none"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Over Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="absolute top-20 left-0 w-full bg-[#111111]/98 backdrop-blur-xl border-b border-primaryAccent/15 font-sans overflow-hidden lg:hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-2">
              {menuItems.map((item, idx) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={idx}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`w-full text-left py-3.5 px-4 rounded-xl text-xs font-bold tracking-wider uppercase transition-all block ${
                      isActive 
                        ? "text-primaryAccent bg-primaryAccent/5 border border-primaryAccent/20" 
                        : "text-textSecondary hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}


            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
