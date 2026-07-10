import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { 
  Plus, Heart, Share2, ShoppingBag, User, FileText, 
  Sparkles, Eye, Trophy, Headphones, ThumbsUp, ShieldCheck,
  ArrowRight, Check, MessageCircle, Star, MapPin, Quote, ArrowLeft, ArrowRight as ArrowRightIcon
} from 'lucide-react';
import * as Icons from 'lucide-react';

// Import Swiper core styles
import 'swiper/css';
import 'swiper/css/pagination';

// Sub-component: Hero Showcase (CSS Orbits)
function HeroShowcase({ portfolioItems = [], services = [], isMobile = false }) {
  const getCardImage = (categoryId, fallbackUrl) => {
    if (!portfolioItems || portfolioItems.length === 0) return fallbackUrl;
    const match = portfolioItems.find(item => {
      const cat = item.category?.toLowerCase() || '';
      if (categoryId === 'background-remove') return cat === 'background-remove' || cat === 'background-replace';
      if (categoryId === 'wedding-invitation') return cat === 'wedding-invitation' || cat === 'wedding-cards' || cat === 'document-editing';
      if (categoryId === 'social-media') return cat === 'social-media-designs' || cat === 'social-media';
      if (categoryId === 'product-ad') return cat === 'product-ads';
      if (categoryId === 'old-photo-restore') return cat === 'old-photo-restore';
      if (categoryId === 'passport-photo') return cat === 'passport-photo' || cat === 'passport-photos';
      return false;
    });
    return match ? (match.image || match.afterImage || fallbackUrl) : fallbackUrl;
  };

  const featuredServices = services.filter(s => s.featured);

  const defaultCards = [
    {
      id: "background-remove",
      category: "BACKGROUND REMOVAL",
      fallbackImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=350&auto=format&fit=crop",
      zIndex: 25
    },
    {
      id: "wedding-invitation",
      category: "WEDDING INVITATION",
      fallbackImg: "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?q=80&w=350&auto=format&fit=crop",
      zIndex: 25
    },
    {
      id: "social-media",
      category: "SOCIAL MEDIA POST",
      fallbackImg: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=350&auto=format&fit=crop",
      zIndex: 25
    },
    {
      id: "product-ad",
      category: "PRODUCT AD DESIGN",
      fallbackImg: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=350&auto=format&fit=crop",
      zIndex: 15
    },
    {
      id: "old-photo-restore",
      category: "OLD PHOTO RESTORATION",
      fallbackImg: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=350&auto=format&fit=crop&sat=-100",
      zIndex: 25
    },
    {
      id: "passport-photo",
      category: "PASSPORT PHOTO",
      fallbackImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=350&auto=format&fit=crop",
      zIndex: 15
    }
  ].map(c => ({
    ...c,
    imageUrl: getCardImage(c.id, c.fallbackImg)
  }));

  const featuredCards = featuredServices.map((svc, idx) => ({
    id: svc.id,
    category: (svc.category || svc.title).toUpperCase(),
    imageUrl: svc.image,
    zIndex: idx % 2 === 0 ? 25 : 15
  }));

  const cards = featuredCards.length > 0 ? featuredCards : defaultCards;

  const [isPaused, setIsPaused] = useState(false);

  const cardSizeClass = isMobile 
    ? "w-[85px] sm:w-[95px] h-[95px] sm:h-[105px] rounded-[6px]" 
    : "w-[110px] md:w-[140px] lg:w-[165px] h-[115px] md:h-[145px] lg:h-[175px] rounded-[14px]";
    
  const cardImgHeightClass = isMobile 
    ? "h-[62px] sm:h-[72px] rounded-[5px]" 
    : "h-[75px] md:h-[95px] lg:h-[118px] rounded-[10px]";

  const badgeSizeClass = isMobile
    ? "w-[100px] h-[100px]"
    : "w-[160px] md:w-[210px] lg:w-[250px] h-[160px] md:h-[210px] lg:h-[250px]";

  const pricingPulseRingClass = isMobile
    ? "w-[110px] h-[110px]"
    : "w-[180px] md:w-[230px] lg:w-[275px] h-[180px] md:h-[230px] lg:h-[275px]";

  return (
    <div className="w-full h-full relative overflow-visible select-none flex items-center justify-center">
      <div className="w-full h-full max-w-[320px] sm:max-w-[400px] md:max-w-[480px] lg:max-w-[650px] aspect-[16/9] relative overflow-visible bg-[url('/stage-bg.png')] bg-contain bg-center bg-no-repeat mx-auto">
        {/* Background glow base */}
        <div className="absolute w-[180px] md:w-[260px] h-[180px] md:h-[260px] rounded-full bg-primaryAccent/5 blur-[70px] pointer-events-none -translate-x-1/2 -translate-y-1/2 z-0 left-[50%] top-[50%]" />

        {/* Pulse glow background ring */}
        <div className="absolute -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none left-[50%] top-[50%]">
          <motion.div 
            animate={{ scale: [1, 1.18, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
            className={`rounded-full border border-primaryAccent/30 ${pricingPulseRingClass}`}
          />
        </div>

        {/* Central Central Badge */}
        <div className="absolute -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none left-[50%] top-[50%]">
          <motion.div
            animate={{ scale: [1, 1.025, 1] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className={`rounded-full bg-[#0a0a0a]/94 border-[2px] border-primaryAccent flex flex-col items-center justify-center shadow-[0_0_25px_rgba(255,106,0,0.65),_inset_0_0_12px_rgba(255,106,0,0.25)] text-center backdrop-blur-2xl ${badgeSizeClass}`}
          >
            <span className="text-[7.5px] sm:text-[10px] md:text-[14px] font-black tracking-[0.25em] text-white/95 uppercase leading-none">STARTING</span>
            <span className="text-[7.5px] sm:text-[10px] md:text-[14px] font-black tracking-[0.25em] text-white/95 uppercase leading-none mt-0.5">PRICE</span>
            <span className="text-[5.5px] sm:text-[7px] md:text-[9px] font-bold tracking-[0.15em] text-textSecondary/80 uppercase mt-0.5">ONLY</span>
            <span className="text-2xl sm:text-3xl md:text-[54px] font-black text-primaryAccent font-sans mt-0.5 leading-none" style={{ textShadow: "0 0 10px rgba(255, 106, 0, 0.6)" }}>₹99</span>
          </motion.div>
        </div>

        {/* Orbiting Cards */}
        {cards.map((card, idx) => {
          const cardImg = card.imageUrl;

          return (
            <div
              key={idx}
              className={isMobile ? "orbit-card-wrapper-mobile" : "orbit-card-wrapper-desktop"}
              style={{
                '--start-angle': `${(360 / cards.length) * idx}deg`,
                animationPlayState: isPaused ? 'paused' : 'running',
                zIndex: card.zIndex
              }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <motion.div
                whileHover={{ 
                  scale: 1.08,
                  border: '1.5px solid rgba(255, 106, 0, 0.95)',
                  boxShadow: '0 0 25px rgba(255, 106, 0, 0.45), 0 12px 36px rgba(0,0,0,0.9)',
                  transition: { duration: 0.2 }
                }}
                className={`bg-gradient-to-b from-[#28283a]/92 via-[#0d0d16]/96 to-[#030306]/98 border border-white/10 border-t-white/20 border-l-white/15 p-2 backdrop-blur-xl flex flex-col justify-between shadow-[0_8px_32px_rgba(255,106,0,0.06),_0_12px_28px_rgba(0,0,0,0.85)] cursor-pointer rounded-[14px] ${cardSizeClass} relative overflow-hidden`}
              >
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/4 to-white/0 pointer-events-none rounded-[14px]" />

              <div className="px-2.5 py-1 rounded-full bg-primaryAccent/10 border border-primaryAccent/30 text-[5px] sm:text-[6.5px] md:text-[8px] font-black text-primaryAccent tracking-wider uppercase w-fit mb-1.5 shadow-[0_0_8px_rgba(255,106,0,0.15)] flex items-center gap-1 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-primaryAccent inline-block shrink-0 animate-pulse" />
                <span className="truncate">{card.category}</span>
              </div>

              <div className={`w-full overflow-hidden border border-white/10 relative bg-black/45 rounded-[10px] ${cardImgHeightClass}`}>
                <img 
                  src={cardImg} 
                  alt={card.category} 
                  className="w-full h-full object-cover pointer-events-none"
                  draggable="false"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </motion.div>
          </div>
        );
      })}
      </div>
    </div>
  );
}

// Sub-component: Services Preview Marquee
function ServicesPreview({ services = [], onOpenOrder }) {
  const [rowOnePaused, setRowOnePaused] = useState(false);
  const [rowTwoPaused, setRowTwoPaused] = useState(false);

  if (!services || services.length === 0) return null;

  const renderCard = (service, idx) => {
    const LucideIcon = Icons[service.icon] || Icons.HelpCircle;
    const fallbackImage = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop";
    const imageUrl = service.image || fallbackImage;

    return (
      <div 
        key={`${service.id}-${idx}`}
        className="w-[220px] sm:w-[280px] h-[300px] sm:h-[350px] mx-3 shrink-0 marquee-card-wrapper bg-darkBg/65 rounded-[24px] overflow-hidden flex flex-col text-left group shadow-lg border border-white/5"
      >
        {/* Image frame */}
        <div className="h-28 sm:h-36 md:h-38 w-full overflow-hidden border-b border-white/5 relative bg-neutral-900">
          <img 
            src={imageUrl} 
            alt={service.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-darkBg/95 via-darkBg/10 to-transparent pointer-events-none" />
          
          {/* Floating Icon bubble */}
          <div className="absolute bottom-3 left-3 w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-darkBg/90 border border-primaryAccent/20 flex items-center justify-center text-primaryAccent shadow-md transition-all duration-300 group-hover:border-primaryAccent group-hover:text-glowAccent">
            <LucideIcon size={16} className="group-hover:rotate-3 transition-transform" />
          </div>
        </div>

        {/* Card Content details */}
        <div className="p-4 sm:p-5 flex flex-col gap-2 flex-1">
          <h3 className="text-xs sm:text-sm font-extrabold text-white tracking-wide group-hover:text-primaryAccent transition-colors truncate">
            {service.title}
          </h3>
          
          <p className="text-[10px] sm:text-[11px] text-textSecondary leading-relaxed font-light line-clamp-2 sm:line-clamp-3">
            {service.description}
          </p>

          {/* Actions footer */}
          <div className="mt-auto flex justify-between items-center border-t border-white/5 pt-3">
            <Link
              to={`/services/${service.id}`}
              onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
              className="text-[8px] sm:text-[9px] uppercase font-bold tracking-widest text-textSecondary hover:text-white transition-colors"
            >
              Details
            </Link>
            
            <button
              onClick={() => onOpenOrder(service.title)}
              className="bg-primaryAccent/10 hover:bg-primaryAccent text-primaryAccent hover:text-darkBg border border-primaryAccent/20 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[8px] sm:text-[9px] font-black uppercase tracking-widest transition-all duration-350 cursor-pointer"
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    );
  };

  // If there are less than 4 services, display stationary centered cards to prevent repeating duplication
  const hasFewServices = services.length < 4;

  if (hasFewServices) {
    return (
      <section 
        id="services" 
        className="py-16 bg-darkBg border-t border-white/5 relative overflow-hidden flex flex-col items-center max-w-full"
      >
        <div className="w-full max-w-[1280px] mx-auto px-6 flex flex-col gap-8 text-center relative z-20 mb-8">
          <div className="flex flex-col items-center gap-3">
            <span className="text-[10px] text-primaryAccent font-black uppercase tracking-[0.2em] px-3.5 py-1.5 border border-primaryAccent/20 bg-primaryAccent/5 rounded-full w-fit">
              Services
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white font-sans leading-none">
              Digital Craftsmanship Services
            </h2>
            <p className="text-sm text-textSecondary font-light max-w-xl leading-relaxed mt-1">
              Explore our professional edit categories. Every file is processed with manual oversight and pixel precision.
            </p>
          </div>
        </div>

        <div className="w-full max-w-[1280px] mx-auto px-6 flex flex-wrap justify-center gap-6 z-20 relative">
          {services.map((s, idx) => renderCard(s, idx))}
        </div>
      </section>
    );
  }

  // Otherwise, run the infinite marquee rows
  const midIdx = Math.ceil(services.length / 2);
  const rowOneItems = services.slice(0, midIdx);
  const rowTwoItems = services.slice(midIdx);

  const rowOneTriple = [...rowOneItems, ...rowOneItems, ...rowOneItems];
  const rowTwoTriple = [...rowTwoItems, ...rowTwoItems, ...rowTwoItems];

  const handleRowOneInteract = (start) => {
    setRowOnePaused(start);
  };

  const handleRowTwoInteract = (start) => {
    setRowTwoPaused(start);
  };

  return (
    <section 
      id="services" 
      className="py-16 bg-darkBg border-t border-white/5 relative overflow-hidden flex flex-col items-center max-w-full"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[100px] bg-primaryAccent/10 rounded-full blur-[90px] pointer-events-none z-10" />

      <div className="w-full max-w-[1280px] mx-auto px-6 flex flex-col gap-8 text-center relative z-20 mb-8">
        <div className="flex flex-col items-center gap-3">
          <span className="text-[10px] text-primaryAccent font-black uppercase tracking-[0.2em] px-3.5 py-1.5 border border-primaryAccent/20 bg-primaryAccent/5 rounded-full w-fit">
            Services
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white font-sans leading-none">
            Digital Craftsmanship Services
          </h2>
          <p className="text-sm text-textSecondary font-light max-w-xl leading-relaxed mt-1">
            Explore our professional edit categories. Hover or hold to freeze and inspect our craft cards.
          </p>
        </div>
      </div>

      {/* Track 1 (LTR) */}
      <div 
        className="w-full relative py-4 overflow-hidden flex"
        onMouseEnter={() => handleRowOneInteract(true)}
        onMouseLeave={() => handleRowOneInteract(false)}
        onTouchStart={() => handleRowOneInteract(true)}
        onTouchEnd={() => handleRowOneInteract(false)}
      >
        <div 
          className="animate-marquee-right"
          style={{ animationPlayState: rowOnePaused ? 'paused' : 'running' }}
        >
          {rowOneTriple.map((s, idx) => renderCard(s, idx))}
        </div>
      </div>

      {/* Track 2 (RTL) */}
      <div 
        className="w-full relative py-4 overflow-hidden flex mt-2"
        onMouseEnter={() => handleRowTwoInteract(true)}
        onMouseLeave={() => handleRowTwoInteract(false)}
        onTouchStart={() => handleRowTwoInteract(true)}
        onTouchEnd={() => handleRowTwoInteract(false)}
      >
        <div 
          className="animate-marquee-left"
          style={{ animationPlayState: rowTwoPaused ? 'paused' : 'running' }}
        >
          {rowTwoTriple.map((s, idx) => renderCard(s, idx))}
        </div>
      </div>
    </section>
  );
}

// Sub-component: About Preview
function AboutPreview() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-darkBg border-t border-white/5 relative overflow-hidden flex items-center min-h-[60vh] lg:min-h-[70vh]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[100px] bg-primaryAccent/10 rounded-full blur-[80px] pointer-events-none z-10" />
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-darkBg to-transparent pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-darkBg to-transparent pointer-events-none z-10" />

      {/* Background CSS Grid Pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-50 css-grid-bg" />

      <div className="w-full max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
        <div className="lg:col-span-6 flex flex-col gap-5 text-left">
          <span className="text-[9px] text-primaryAccent font-black uppercase tracking-[0.2em] px-3 py-1 border border-primaryAccent/15 bg-primaryAccent/5 rounded-full w-fit font-mono">
            Our Story
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-none font-sans">
            About MyPhoto<span className="text-primaryAccent">Fix</span>
          </h2>
          <p className="text-xs sm:text-sm text-textSecondary font-light leading-relaxed max-w-xl">
            MyPhotoFix was created with one simple mission — transforming memories, photos, and ideas into meaningful digital creations. Every project is handled personally with creativity and attention to detail.
          </p>
          <Link
            to="/about"
            onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primaryAccent hover:text-white transition-colors group w-fit focus:outline-none mt-2 cursor-pointer"
          >
            Read My Story
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="lg:col-span-6 flex items-center justify-center relative min-h-[320px] lg:min-h-[400px] w-full">
          <div className="absolute w-72 h-72 rounded-full bg-primaryAccent/10 blur-[90px] pointer-events-none -z-10 animate-pulse" />
          
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute w-72 h-72 rounded-full border border-dashed border-primaryAccent/20 pointer-events-none"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="absolute w-60 h-60 rounded-full border border-primaryAccent/10 pointer-events-none"
          />
          
          <motion.div
            animate={{ rotate: 180 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute w-50 h-50 rounded-full border border-dotted border-primaryAccent/25 pointer-events-none"
          />

          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="w-44 h-44 sm:w-48 sm:h-48 rounded-full border border-primaryAccent/30 bg-darkBg/90 backdrop-blur-xl relative flex items-center justify-center shadow-[0_0_40px_rgba(255,122,0,0.12),_inset_0_0_20px_rgba(255,122,0,0.05)] cursor-pointer group overflow-hidden"
          >
            <img 
              src="/logo.jpg" 
              alt="MyPhotoFix logo" 
              className="w-full h-full object-cover rounded-full opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
            />
            <div className="absolute inset-0 rounded-full border-[3px] border-darkBg/80" />
            <div className="absolute inset-0 rounded-full border border-white/10 group-hover:border-primaryAccent/35 transition-colors" />
          </motion.div>

          {[
            { size: 4, x: -90, y: -80, delay: 0 },
            { size: 6, x: 100, y: -100, delay: 1.2 },
            { size: 3, x: -110, y: 70, delay: 0.6 },
            { size: 5, x: 120, y: 80, delay: 1.8 },
            { size: 4, x: 10, y: -130, delay: 2.4 },
            { size: 3, x: -20, y: 120, delay: 3 },
          ].map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ x: p.x, y: p.y, opacity: 0.3 }}
              animate={{
                y: [p.y, p.y - 12, p.y],
                x: [p.x, p.x + 8, p.x],
                opacity: [0.3, 0.7, 0.3]
              }}
              transition={{
                duration: 4.5 + p.delay,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute rounded-full bg-primaryAccent/60 shadow-[0_0_6px_#FF7A00] pointer-events-none"
              style={{ width: p.size, height: p.size }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// Sub-component: Pricing Preview
function PricingPreview({ onOpenOrder }) {
  const highlights = [
    "Fast Delivery",
    "High Quality Output",
    "Personal Support",
    "Revisions Available"
  ];

  return (
    <section className="py-12 sm:py-16 bg-darkBg border-t border-white/5 relative overflow-hidden flex flex-col items-center justify-center">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[100px] bg-primaryAccent/10 rounded-full blur-[80px] pointer-events-none z-10" />
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-darkBg to-transparent pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-darkBg to-transparent pointer-events-none z-10" />

      <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-primaryAccent/[0.02] via-transparent to-glowAccent/[0.02] z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primaryAccent/5 rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="w-full max-w-[1280px] mx-auto px-6 flex flex-col gap-8 z-10 relative">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="text-[10px] text-primaryAccent font-black uppercase tracking-[0.2em] px-3.5 py-1.5 border border-primaryAccent/10 bg-primaryAccent/5 rounded-full font-mono">
            Pricing Overview
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans leading-none">
            Rates & Payments
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto w-full mt-2">
          {/* Rate Card */}
          <div className="glass-panel rounded-[24px] p-8 border border-primaryAccent/15 bg-[#080706]/95 flex flex-col justify-between relative text-left shadow-[0_20px_50px_rgba(0,0,0,0.8),_0_0_20px_rgba(255,122,0,0.04)] group">
            <span className="absolute -top-3.5 left-8 bg-gradient-to-r from-primaryAccent to-glowAccent text-darkBg font-black text-[9px] uppercase tracking-widest px-3.5 py-1.5 rounded-md">
              Starting Rate
            </span>

            <div className="flex flex-col gap-5 mt-2">
              <div>
                <h3 className="text-xl font-bold text-white tracking-wide">Starting at ₹99</h3>
                <p className="text-xs text-textSecondary font-light leading-relaxed mt-2">
                  Basic editing services start from ₹99. Final pricing depends on the complexity of the work and requirements.
                </p>
              </div>

              <div className="w-full h-[1px] bg-white/10 my-1" />

              <ul className="flex flex-col gap-3.5">
                {highlights.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-xs text-textSecondary font-light">
                    <span className="w-4.5 h-4.5 rounded-full bg-primaryAccent/10 border border-primaryAccent/25 flex items-center justify-center text-primaryAccent shrink-0">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/pricing"
              onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
              className="w-full py-4 mt-8 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primaryAccent/30 text-white font-black text-xs tracking-wider uppercase rounded-full shadow-md text-center transition-all cursor-pointer block"
            >
              View Full Pricing
            </Link>
          </div>

          {/* Payment & Inquiry QR Card */}
          <div className="glass-panel rounded-[24px] p-8 border border-primaryAccent/15 bg-[#080706]/95 flex flex-col justify-between text-left relative shadow-[0_20px_50px_rgba(0,0,0,0.8),_0_0_20px_rgba(255,122,0,0.04)] group">
            <div className="flex flex-col items-center gap-6">
              <div className="relative group p-3.5 rounded-2xl bg-neutral-900/60 border border-primaryAccent/25 shadow-glow-orange-sm">
                <div className="absolute inset-0 bg-primaryAccent/10 rounded-2xl blur-lg pointer-events-none group-hover:opacity-100 transition-opacity" />
                <svg className="w-28 h-28 text-primaryAccent" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M5 5h30v30H5V5zm5 5v20h20V10H10z" />
                  <path d="M65 5h30v30H65V5zm5 5v20h20V10H70z" />
                  <path d="M5 65h30v30H5V65zm5 5v20h20V70H10z" />
                  <rect x="15" y="15" width="10" height="10" />
                  <rect x="75" y="15" width="10" height="10" />
                  <rect x="15" y="75" width="10" height="10" />
                  <rect x="45" y="5" width="10" height="10" />
                  <rect x="55" y="15" width="5" height="5" />
                  <rect x="45" y="25" width="15" height="5" />
                  <rect x="5" y="45" width="20" height="5" />
                  <rect x="15" y="55" width="10" height="10" />
                  <rect x="45" y="45" width="10" height="10" />
                  <rect x="55" y="55" width="5" height="15" />
                  <rect x="65" y="45" width="15" height="5" />
                  <rect x="85" y="45" width="10" height="10" />
                  <rect x="75" y="65" width="5" height="5" />
                  <rect x="65" y="75" width="10" height="15" />
                  <rect x="85" y="65" width="5" height="25" />
                  <rect x="45" y="75" width="10" height="5" />
                  <rect x="55" y="85" width="15" height="10" />
                </svg>
              </div>

              <div className="text-left flex flex-col gap-2">
                <div className="flex items-center gap-2 text-primaryAccent">
                  <ShieldCheck size={16} />
                  <h4 className="text-xs font-black uppercase tracking-wider">Payment & Inquiry Process</h4>
                </div>
                <p className="text-[11px] text-textSecondary/90 leading-relaxed font-light font-sans">
                  Before making any payment, please first contact us on WhatsApp and share your requirements. After reviewing your service request, we will inform you of the final amount based on the complexity of the work.
                </p>
              </div>
            </div>

            <button
              onClick={() => onOpenOrder("Inquiry QR Code Page")}
              className="w-full py-4 mt-6 bg-gradient-to-r from-primaryAccent to-glowAccent text-darkBg font-black text-xs tracking-wider uppercase rounded-full shadow-lg hover:scale-[1.01] transition-transform flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <MessageCircle size={15} />
              Chat on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Sub-component: Why Choose Us
function WhyChooseUs() {
  const steps = [
    { title: "Affordable Price", desc: "Basic layout adjustments and image enhancements starting at a highly entry-friendly ₹99 rate." },
    { title: "Rapid Delivery", desc: "Most edit orders processed and returned in under 24 hours without sacrificing pixel sharpness." },
    { title: "Watermarked Preview", desc: "Inspect watermarked draft edits to request revisions before completing final invoice payment." },
    { title: "Collaborative Chat", desc: "Provide real-time suggestions and files directly through a dedicated 1-on-1 WhatsApp chat." }
  ];

  return (
    <section className="py-16 sm:py-20 bg-darkSecondary/5 border-t border-white/5 relative overflow-hidden text-left">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.015)_0%,transparent_75%)] pointer-events-none -z-10" />
      
      <div className="w-full max-w-[1280px] mx-auto px-6 flex flex-col gap-10 sm:gap-14 z-10 relative">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-[10px] text-primaryAccent font-black uppercase tracking-[0.2em] px-3.5 py-1.5 border border-primaryAccent/20 bg-primaryAccent/5 rounded-full w-fit">
            Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans leading-none">
            Why Choose MyPhotoFix?
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
          {steps.map((step, idx) => (
            <div 
              key={idx}
              className="glass-panel border border-white/5 p-4 sm:p-6 rounded-[20px] sm:rounded-[24px] flex flex-col gap-2 group hover:border-primaryAccent/25 hover:shadow-[0_8px_30px_rgba(255,106,0,0.04)] transition-all duration-350 bg-darkBg/25"
            >
              <span className="text-[20px] sm:text-[28px] font-black text-primaryAccent/10 group-hover:text-primaryAccent/25 transition-colors font-mono leading-none">
                0{idx + 1}
              </span>
              <h3 className="text-xs sm:text-sm font-extrabold text-white group-hover:text-primaryAccent transition-colors">
                {step.title}
              </h3>
              <p className="text-[10px] sm:text-xs text-textSecondary font-light leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Sub-component: Quick Inquiry Form
function QuickInquiryForm({ services = [] }) {
  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // numeric only
    if (value.length <= 10) {
      setPhone(value);
    }
  };
  const [imageFile, setImageFile] = useState(null);
  const [compressedBase64, setCompressedBase64] = useState('');
  const [uploading, setUploading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (services.length > 0 && !service) {
      setService(services[0].title);
    } else if (!service) {
      setService('General Inquiry');
    }
  }, [services, service]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);
    setUploading(true);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 250;
        const MAX_HEIGHT = 250;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.65);
        setCompressedBase64(compressedDataUrl);
        setUploading(false);
      };
    };
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg("Please fill out Name and Phone fields.");
      return;
    }
    if (phone.length !== 10) {
      setErrorMsg("Please enter a valid 10-digit phone number.");
      return;
    }
    setErrorMsg('');

    const fullPhone = `${countryCode} ${phone}`;

    const newInquiry = {
      id: Date.now(),
      name,
      phone: fullPhone,
      email: 'not-provided@myphotofix.in',
      service,
      message: 'Quick Home Inquiry with Image',
      imageThumbnail: compressedBase64 || null,
      date: new Date().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      status: "Pending"
    };

    try {
      const existing = localStorage.getItem('myphotofix_bookings');
      const bookings = existing ? JSON.parse(existing) : [];
      bookings.unshift(newInquiry);
      localStorage.setItem('myphotofix_bookings', JSON.stringify(bookings));
    } catch (err) {
      console.warn("Storage quota limit reached.", err);
    }

    confetti({
      particleCount: 50,
      spread: 50,
      origin: { y: 0.85 },
      colors: ['#FF6A00', '#FF7B1A']
    });

    setSuccessMsg("Inquiry submitted! Opening WhatsApp...");

    const textMsg = `Hello MyPhotoFix! I submitted a quick home inquiry:

*Name:* ${name}
*Phone:* ${fullPhone}
*Service:* ${service}
*Note:* Image uploaded to local draft.`;

    const waLink = `https://wa.me/919100920018?text=${encodeURIComponent(textMsg)}`;

    setName('');
    setPhone('');
    setImageFile(null);
    setCompressedBase64('');

    setTimeout(() => {
      setSuccessMsg('');
      window.open(waLink, '_blank');
    }, 1800);
  };

  return (
    <section className="py-12 sm:py-16 bg-transparent border-t border-white/5 relative z-10">
      <div className="w-full max-w-[550px] mx-auto px-6">
        <div className="glass-panel border border-white/10 rounded-[28px] p-6 sm:p-8 bg-darkBg/40 backdrop-blur-xl relative shadow-glow-cyan text-left">
          
          <div className="flex flex-col gap-2 mb-6 text-center">
            <span className="text-[9px] text-primaryAccent font-black uppercase tracking-[0.25em] px-3 py-1 border border-primaryAccent/15 bg-primaryAccent/5 rounded-full w-fit mx-auto font-mono">
              Quick Inquiry
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-sans">
              Instant Order Inquiry
            </h3>
            <p className="text-xs text-textSecondary font-light leading-relaxed max-w-sm mx-auto">
              Fill in your contact details, upload your draft photo, and send directly to our WhatsApp chat.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
            {errorMsg && (
              <div className="text-[11px] text-red-400 bg-red-950/20 border border-red-500/15 px-3 py-2 rounded-xl flex items-center gap-1.5 font-medium">
                <span>⚠️</span>
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="text-[11px] text-green-400 bg-green-950/20 border border-green-500/15 px-3 py-2 rounded-xl flex items-center gap-1.5 font-medium">
                <span>✅</span>
                <span>{successMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-textSecondary uppercase tracking-wider font-bold">Your Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full px-4 py-3 text-xs rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-primaryAccent focus:bg-white/[0.05] transition-all"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-textSecondary uppercase tracking-wider font-bold">WhatsApp Phone</label>
                <div className="flex gap-2">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="bg-neutral-950 border border-white/10 text-white text-xs rounded-xl px-2.5 py-3 focus:outline-none focus:border-primaryAccent transition-all cursor-pointer font-bold w-[80px]"
                  >
                    <option value="+91" className="bg-neutral-900 text-white font-sans">+91</option>
                    <option value="+1" className="bg-neutral-900 text-white font-sans">+1</option>
                    <option value="+44" className="bg-neutral-900 text-white font-sans">+44</option>
                    <option value="+971" className="bg-neutral-900 text-white font-sans">+971</option>
                    <option value="+61" className="bg-neutral-900 text-white font-sans">+61</option>
                    <option value="+966" className="bg-neutral-900 text-white font-sans">+966</option>
                  </select>
                  <input 
                    type="tel" 
                    required
                    placeholder="10-digit number"
                    value={phone}
                    onChange={handlePhoneChange}
                    className="flex-1 px-4 py-3 text-xs rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-primaryAccent focus:bg-white/[0.05] transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-textSecondary uppercase tracking-wider font-bold">Service Category</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-4 py-3 text-xs rounded-xl bg-neutral-950 border border-white/10 text-white focus:outline-none focus:border-primaryAccent focus:bg-neutral-900 transition-all cursor-pointer"
              >
                {services.map((s, idx) => (
                  <option key={idx} value={s.title}>{s.title}</option>
                ))}
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] text-textSecondary uppercase tracking-wider font-bold">Upload Photo (Optional)</label>
              <div className="flex items-center gap-3">
                <label className="flex-1 flex items-center justify-center gap-2 border border-dashed border-white/10 hover:border-primaryAccent/30 hover:bg-white/[0.02] rounded-xl px-4 py-3 text-[11px] text-textSecondary hover:text-white cursor-pointer transition-all">
                  <svg className="w-4 h-4 text-primaryAccent shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  <span>{imageFile ? imageFile.name.substring(0, 18) + '...' : 'Choose Image'}</span>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
                {compressedBase64 && (
                  <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 shrink-0 relative bg-neutral-950">
                    <img src={compressedBase64} alt="Upload draft" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={uploading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primaryAccent to-glowAccent text-darkBg font-black py-3.5 px-6 rounded-xl text-xs tracking-wider uppercase shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{uploading ? 'Processing...' : 'Send WhatsApp Message'}</span>
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.446L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 2.023 14.072 1.01 11.993 1.01 6.559 1.01 2.135 5.378 2.131 10.806c-.001 1.694.446 3.348 1.296 4.793L2.4 19.98l4.247-1.113z"/>
              </svg>
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

// Sub-component: Testimonials Slider
function Testimonials({ testimonials = [] }) {
  const [swiperInstance, setSwiperInstance] = useState(null);

  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section id="reviews" className="py-12 sm:py-16 md:py-24 border-t border-white/5 bg-darkSecondary/5 relative overflow-hidden max-w-full">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.02)_0%,transparent_70%)] pointer-events-none -z-10" />

      <div className="w-full max-w-[1280px] mx-auto px-6 flex flex-col gap-10 md:gap-14 relative z-20">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-[10px] text-primaryAccent font-black uppercase tracking-[0.2em] px-3.5 py-1.5 border border-primaryAccent/20 bg-primaryAccent/5 rounded-full">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans leading-none">
            Trusted By Global Clients
          </h2>
        </div>

        <div className="w-full min-w-0 max-w-full overflow-hidden relative px-2 sm:px-14">
          <Swiper
            onSwiper={setSwiperInstance}
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            className="w-full pb-14 testimonial-swiper"
          >
            {testimonials.map((item, idx) => (
              <SwiperSlide key={idx} className="h-auto">
                <div className="glass-panel rounded-[24px] p-6 flex flex-col justify-between h-full text-left relative overflow-hidden group hover:border-primaryAccent/20 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.15)] bg-darkBg/25">
                  <Quote className="absolute right-6 top-6 text-white/5 w-20 h-20 pointer-events-none" />

                  <div className="flex flex-col gap-4 relative">
                    <div className="flex items-center gap-1">
                      {[...Array(item.rating)].map((_, starIdx) => (
                        <Star key={starIdx} size={14} className="fill-glowAccent text-glowAccent" />
                      ))}
                    </div>

                    <p className="text-xs text-textSecondary leading-relaxed font-light italic">
                      "{item.text}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3.5 mt-8 pt-4 border-t border-white/5 relative">
                    <img 
                      src={item.avatar} 
                      alt={item.name} 
                      className="w-10 h-10 rounded-full object-cover border border-primaryAccent/30"
                      loading="lazy"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white tracking-wide">{item.name}</h4>
                      <div className="flex items-center gap-1 text-[10px] text-textSecondary/80 mt-0.5 font-light">
                        <MapPin size={10} className="text-primaryAccent shrink-0" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            onClick={() => swiperInstance?.slidePrev()}
            className="testimonial-swiper-btn testimonial-prev absolute left-0 top-[40%] -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-textSecondary hover:text-white z-30 cursor-pointer"
            aria-label="Previous slide"
          >
            <ArrowLeft size={16} />
          </button>
          
          <button
            onClick={() => swiperInstance?.slideNext()}
            className="testimonial-swiper-btn testimonial-next absolute right-0 top-[40%] -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-textSecondary hover:text-white z-30 cursor-pointer"
            aria-label="Next slide"
          >
            <ArrowRightIcon size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

// Sub-component: Home CTA Banner
function HomeCTA({ onOpenOrder }) {
  return (
    <section className="py-16 bg-gradient-to-b from-darkBg to-darkSecondary/20 border-t border-white/5 relative overflow-hidden flex flex-col items-center">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[150px] bg-primaryAccent/5 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse" />

      <div className="w-full max-w-[1280px] mx-auto px-6 z-10 relative flex flex-col items-center text-center gap-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white max-w-2xl leading-tight">
          Ready to Elevate Your Visuals?
        </h2>
        <p className="text-xs sm:text-sm text-textSecondary/80 font-light max-w-md leading-relaxed">
          Have an old picture to restore or design templates to adjust? Contact us on WhatsApp for a custom quick-quote quote instantly.
        </p>

        <button
          onClick={() => onOpenOrder("CTA Banner")}
          className="flex items-center gap-2 bg-gradient-to-r from-primaryAccent to-glowAccent text-darkBg font-black px-8 py-4 rounded-full text-xs tracking-wider uppercase shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer mt-2"
        >
          <MessageCircle size={15} />
          Start Chat Now
        </button>
      </div>
    </section>
  );
}

// Main Page Component: Home
export default function Home({ onOpenOrder, portfolioItems = [], services = [], testimonials = [] }) {
  const words = [
    "Background Removal",
    "Wedding Invitation Design",
    "Product Advertisement Design",
    "Passport Photos",
    "Resume Design",
    "Photo Restoration"
  ];
  
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);

  useEffect(() => {
    let timer;
    const fullWord = words[currentWordIdx];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        setTypingSpeed(60);
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        setTypingSpeed(120);
      }, typingSpeed);
    }

    if (!isDeleting && currentText === fullWord) {
      timer = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentWordIdx((prev) => (prev + 1) % words.length);
      setTypingSpeed(250);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIdx]);

  return (
    <div className="bg-darkBg text-white font-sans relative overflow-hidden">
      
      {/* Hero Section */}
      <section 
        id="home" 
        className="min-h-fit lg:min-h-[calc(100vh-80px)] lg:h-[calc(100vh-80px)] w-full flex items-center bg-darkBg relative pt-2 lg:pt-0 pb-4 lg:pb-0 bg-none lg:bg-[url('/stage-bg.png')] lg:bg-[length:128vh_72vh] lg:bg-[right_6vh_bottom_6vh] bg-no-repeat overflow-hidden isolate"
      >
        {/* CSS-based Animated Glow Background */}
        <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
          <div className="absolute top-[20%] right-[10%] w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-primaryAccent/10 rounded-full blur-[100px] sm:blur-[130px] animate-pulse" />
          <div className="absolute bottom-[10%] left-[20%] w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-glowAccent/5 rounded-full blur-[90px] sm:blur-[120px] animate-pulse-slow" />
        </div>

        <div className="absolute top-0 left-0 w-full md:w-[58%] h-full bg-gradient-to-r from-black/85 via-black/60 to-transparent pointer-events-none -z-10" />

        <div className="w-full max-w-[1280px] mx-auto px-6 h-full flex items-center relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-center w-full h-full">
            
            {/* Left Content */}
            <div className="md:col-span-6 flex flex-col justify-center gap-3.5 sm:gap-4.5 text-left h-full">
              <div className="w-fit border border-primaryAccent/30 bg-primaryAccent/5 rounded-full px-4 py-1.5 text-[9px] sm:text-[10px] text-primaryAccent font-bold tracking-[0.15em] uppercase flex items-center gap-1.5">
                <span className="text-primaryAccent font-black text-xs">★</span>
                <span>Professional Photo Editing Studio</span>
              </div>

              <h1 
                className="font-extrabold text-white leading-[1.08] tracking-tight font-sans text-left"
                style={{ 
                  fontSize: "clamp(2rem, 3.8vw, 3.2rem)",
                  textShadow: "0 2px 10px rgba(0, 0, 0, 0.95), 0 0 2px rgba(0, 0, 0, 0.9)"
                }}
              >
                Professional <br />
                <span className="text-primaryAccent">Photo Editing</span> <br />
                & Digital Design
              </h1>

              <div className="flex items-center gap-2 text-textSecondary font-semibold tracking-wider text-[11px] sm:text-xs">
                <span className="w-6 h-[2px] bg-primaryAccent rounded-full shrink-0" />
                <span>We Edit. You Shine.</span>
              </div>

              <div 
                className="text-white font-bold tracking-wide select-none min-h-[28px] sm:min-h-[36px]"
                style={{ 
                  fontSize: "clamp(1.15rem, 1.8vw, 1.6rem)",
                  textShadow: "0 2px 8px rgba(0, 0, 0, 0.95), 0 0 2px rgba(0, 0, 0, 0.9)"
                }}
              >
                <span>{currentText}</span>
                <span className="text-primaryAccent font-mono ml-0.5 animate-pulse">|</span>
              </div>

              {/* Category Chips */}
              <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-wrap lg:gap-2 my-2.5">
                <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-primaryAccent/20 bg-black/40 text-[9px] sm:text-[10px] text-white font-bold uppercase tracking-wider hover:border-primaryAccent/50 transition-all cursor-pointer">
                  <Plus size={10} className="text-primaryAccent shrink-0" />
                  <span className="truncate">Background Removal</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-primaryAccent/20 bg-black/40 text-[9px] sm:text-[10px] text-white font-bold uppercase tracking-wider hover:border-primaryAccent/50 transition-all cursor-pointer">
                  <Heart size={10} className="text-primaryAccent shrink-0" />
                  <span className="truncate">Wedding Cards</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-primaryAccent/20 bg-black/40 text-[9px] sm:text-[10px] text-white font-bold uppercase tracking-wider hover:border-primaryAccent/50 transition-all cursor-pointer">
                  <Share2 size={10} className="text-primaryAccent shrink-0" />
                  <span className="truncate">Social Media Posts</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-primaryAccent/20 bg-black/40 text-[9px] sm:text-[10px] text-white font-bold uppercase tracking-wider hover:border-primaryAccent/50 transition-all cursor-pointer">
                  <ShoppingBag size={10} className="text-primaryAccent shrink-0" />
                  <span className="truncate">Product Ads</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-primaryAccent/20 bg-black/40 text-[9px] sm:text-[10px] text-white font-bold uppercase tracking-wider hover:border-primaryAccent/50 transition-all cursor-pointer">
                  <User size={10} className="text-primaryAccent shrink-0" />
                  <span className="truncate">Passport Photos</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-primaryAccent/20 bg-black/40 text-[9px] sm:text-[10px] text-white font-bold uppercase tracking-wider hover:border-primaryAccent/50 transition-all cursor-pointer">
                  <FileText size={10} className="text-primaryAccent shrink-0" />
                  <span className="truncate">Resume Design</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-row gap-2.5 sm:gap-3.5 mt-1 w-full">
                <button
                  onClick={() => onOpenOrder("General Inquiry")}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-gradient-to-r from-primaryAccent to-glowAccent text-darkBg font-black py-3 sm:py-3.5 px-3 rounded-full tracking-wider uppercase hover:scale-[1.01] active:scale-[0.99] transition-all text-[9px] sm:text-xs cursor-pointer shadow-md text-center"
                >
                  <Sparkles size={11} className="shrink-0" />
                  <span className="truncate">Order Now</span>
                </button>
                <Link
                  to="/services"
                  className="flex-1 flex items-center justify-center gap-1.5 border border-primaryAccent/25 bg-black/40 hover:bg-primaryAccent/5 text-white font-bold py-3 sm:py-3.5 px-3 rounded-full tracking-wider uppercase transition-all text-[9px] sm:text-xs cursor-pointer text-center"
                >
                  <Eye size={11} className="shrink-0" />
                  <span className="truncate">View Services</span>
                </Link>
              </div>

              {/* Bottom stats */}
              <div className="hidden sm:flex flex-wrap items-center gap-x-6 sm:gap-x-8 gap-y-3 border-t border-white/5 pt-5 mt-2 max-w-xl">
                <div className="flex items-center gap-2 shrink-0">
                  <Trophy size={15} className="text-primaryAccent shrink-0" />
                  <div className="text-left leading-tight">
                    <p className="text-[10px] sm:text-[11px] font-black text-white">1000+</p>
                    <p className="text-[8px] sm:text-[9px] text-textSecondary font-light uppercase tracking-wider">Projects Completed</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Headphones size={15} className="text-primaryAccent shrink-0" />
                  <div className="text-left leading-tight">
                    <p className="text-[10px] sm:text-[11px] font-black text-white">24/7</p>
                    <p className="text-[8px] sm:text-[9px] text-textSecondary font-light uppercase tracking-wider">Fast Support</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <ThumbsUp size={15} className="text-primaryAccent shrink-0" />
                  <div className="text-left leading-tight">
                    <p className="text-[10px] sm:text-[11px] font-black text-white">100%</p>
                    <p className="text-[8px] sm:text-[9px] text-textSecondary font-light uppercase tracking-wider">Client Satisfaction</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <ShieldCheck size={15} className="text-primaryAccent shrink-0" />
                  <div className="text-left leading-tight">
                    <p className="text-[10px] sm:text-[11px] font-black text-white">On-Time</p>
                    <p className="text-[8px] sm:text-[9px] text-textSecondary font-light uppercase tracking-wider">Delivery</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right block: Showcase Area */}
            <div className="md:col-span-6 w-full h-[280px] sm:h-[340px] md:h-[450px] lg:h-[550px] relative flex items-center justify-center overflow-visible mt-6 md:mt-0">
              {/* Mobile Showcase (only visible on mobile < 768px) */}
              <div className="md:hidden w-full h-full flex items-center justify-center relative overflow-visible">
                <HeroShowcase portfolioItems={portfolioItems} services={services} isMobile={true} />
              </div>

              {/* Tablet & Desktop Showcase (visible on screens >= 768px) */}
              <div className="hidden md:block w-full h-full relative overflow-visible">
                <HeroShowcase portfolioItems={portfolioItems} services={services} isMobile={false} />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-darkBg via-darkBg/50 to-transparent pointer-events-none z-10" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[600px] h-[120px] bg-primaryAccent/10 rounded-full blur-[90px] pointer-events-none z-10" />
      </section>

      {/* Services Marquee */}
      <ServicesPreview services={services} onOpenOrder={onOpenOrder} />

      {/* About Preview */}
      <AboutPreview />

      {/* Pricing Preview */}
      <PricingPreview onOpenOrder={onOpenOrder} />

      {/* Why Choose Us timeline */}
      <WhyChooseUs />

      {/* Quick Inquiry Form */}
      <QuickInquiryForm services={services} />

      {/* Testimonials */}
      <Testimonials testimonials={testimonials} />

      {/* Home CTA Banner */}
      <HomeCTA onOpenOrder={onOpenOrder} />

    </div>
  );
}
