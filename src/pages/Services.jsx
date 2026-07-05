import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function Services({ services = [], onOpenOrder }) {
  const serviceImages = {
    "background-remove": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400&auto=format&fit=crop",
    "photo-restoration": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    "family-edit": "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=400&auto=format&fit=crop",
    "object-remove": "https://images.unsplash.com/photo-1472289065668-ce650ac443d2?q=80&w=400&auto=format&fit=crop",
    "passport-photos": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    "resume-design": "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=400&auto=format&fit=crop",
    "product-ads": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop",
    "social-media-design": "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=400&auto=format&fit=crop",
    "image-enhancement": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    "photo-retouching": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <section 
      id="services" 
      className="py-24 sm:py-32 relative overflow-hidden"
    >
      {/* Background CSS Grid Pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40 css-grid-bg" />

      {/* Constraints container */}
      <div className="w-full max-w-[1280px] mx-auto px-6 flex flex-col gap-14 text-center z-10 relative">
        
        {/* Header Title */}
        <div className="flex flex-col items-center gap-3">
          <span className="text-[10px] text-primaryAccent font-black uppercase tracking-[0.2em] px-3.5 py-1.5 border border-primaryAccent/20 bg-primaryAccent/5 rounded-full shadow-[0_0_10px_rgba(255,106,0,0.05)]">
            Our Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white font-sans">
            Digital Craftsmanship Services
          </h2>
          <p className="text-sm text-textSecondary font-light max-w-xl mt-1 leading-relaxed">
            Every file is processed with manual oversight and pixel precision to guarantee professional, high-end layouts.
          </p>
        </div>

        {/* 10 Primary Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        >
          {services.map((service, idx) => {
            const LucideIcon = Icons[service.icon] || Icons.HelpCircle;
            const fallbackImage = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop";
            const imageUrl = serviceImages[service.id] || fallbackImage;

            return (
              <motion.div
                key={service.id || idx}
                variants={cardVariants}
                className="h-full"
              >
                {/* Premium marquee-card-wrapper CSS styling (high performance, no Canvas) */}
                <div className="marquee-card-wrapper glass-panel glass-panel-hover rounded-[24px] overflow-hidden flex flex-col text-left group shadow-lg h-full bg-darkBg/60">
                  {/* Image frame */}
                  <div className="h-44 w-full overflow-hidden border-b border-white/5 relative bg-neutral-900">
                    <img 
                      src={imageUrl} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-darkBg/95 via-darkBg/10 to-transparent pointer-events-none" />
                    
                    {/* Floating Icon bubble */}
                    <div className="absolute bottom-4 left-4 w-11 h-11 rounded-xl bg-darkBg/90 border border-primaryAccent/20 flex items-center justify-center text-primaryAccent shadow-md transition-all duration-300 group-hover:border-primaryAccent group-hover:text-glowAccent">
                      <LucideIcon size={20} className="group-hover:rotate-3 transition-transform" />
                    </div>
                  </div>

                  {/* Card Content details */}
                  <div className="p-6 flex flex-col gap-3 flex-1">
                    <h3 className="text-base font-extrabold text-white tracking-wide group-hover:text-primaryAccent transition-colors">
                      {service.title}
                    </h3>
                    
                    <p className="text-xs text-textSecondary leading-relaxed font-light line-clamp-3">
                      {service.description}
                    </p>

                    {/* Actions footer */}
                    <div className="mt-auto flex justify-between items-center border-t border-white/5 pt-4">
                      <Link
                        to={`/services/${service.id}`}
                        onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
                        className="text-[9px] uppercase font-bold tracking-widest text-textSecondary hover:text-white transition-colors"
                      >
                        Details
                      </Link>
                      
                      <button
                        onClick={() => onOpenOrder(service.title)}
                        className="bg-primaryAccent/10 hover:bg-primaryAccent text-primaryAccent hover:text-darkBg border border-primaryAccent/20 px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all duration-350 cursor-pointer"
                      >
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
