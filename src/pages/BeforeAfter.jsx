import React, { useState } from 'react';
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import { motion, AnimatePresence } from 'framer-motion';

export default function BeforeAfter({ portfolioItems = [], services = [] }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = services.length > 0
    ? [ { name: "All Work", id: "all" }, ...services.map(s => ({ name: s.title, id: s.id })) ]
    : [
        { name: "All Work", id: "all" },
        { name: "Background Removal", id: "background-remove" },
        { name: "Photo Restoration", id: "old-photo-restore" },
        { name: "Object Removal", id: "object-remove" }
      ];

  // Fallback items if portfolioItems is empty
  const defaultShowcases = [
    {
      id: 101,
      title: "E-Commerce Product Isolation",
      category: "background-remove",
      beforeImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop&blur=30",
      afterImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
      date: "2026-06-18"
    },
    {
      id: 102,
      title: "Vintage Archival Portrait Colorization",
      category: "old-photo-restore",
      beforeImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop&sat=-100",
      afterImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
      date: "2026-06-20"
    },
    {
      id: 103,
      title: "Scenic Landscape Object Removal",
      category: "object-remove",
      beforeImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop&blur=20",
      afterImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop",
      date: "2026-06-22"
    }
  ];

  const itemsToUse = portfolioItems.length > 0 ? portfolioItems : defaultShowcases;

  const filteredItems = itemsToUse.filter(item => {
    if (!item.beforeImage || !item.afterImage) return false;
    if (activeCategory === 'all') return true;
    
    // If services list is empty, handle static default showcases mappings
    if (services.length === 0) {
      if (activeCategory === 'background-remove') {
        return item.category === 'background-remove' || item.category === 'background-replace';
      }
    }
    
    return item.category === activeCategory;
  });

  return (
    <section 
      id="before-after" 
      className="pt-6 pb-20 sm:pt-10 sm:pb-28 bg-darkBg relative overflow-hidden"
    >
      {/* Background CSS Grid Pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40 css-grid-bg" />

      {/* Background glow flares */}
      <div className="absolute top-1/4 left-0 w-[450px] h-[300px] bg-primaryAccent/5 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[300px] bg-primaryAccent/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="w-full max-w-[1280px] mx-auto px-6 flex flex-col gap-10 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-[10px] text-primaryAccent font-black uppercase tracking-[0.2em] px-3.5 py-1.5 border border-primaryAccent/20 bg-primaryAccent/5 rounded-full">
            Slider Showcase
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white font-sans">
            Interactive Before & After Gallery
          </h2>
          <p className="text-sm text-textSecondary font-light max-w-xl leading-relaxed mt-1">
            Drag the slider divider left and right on any card to inspect our professional photo restorations and layout design cutouts.
          </p>
        </div>

        {/* Compact Category Selector */}
        <div className="flex justify-center max-w-md mx-auto w-full mb-6 z-30 relative px-4">
          <div className="w-full relative">
            <select
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl bg-darkSecondary/80 border border-white/10 text-white text-xs font-bold uppercase tracking-wider focus:outline-none focus:border-primaryAccent appearance-none cursor-pointer shadow-lg backdrop-blur-xl font-mono"
            >
              {categories.map((cat, idx) => (
                <option key={idx} value={cat.id} className="bg-neutral-900 text-white font-sans py-2">
                  {cat.name.toUpperCase()}
                </option>
              ))}
            </select>
            {/* Custom arrow icon */}
            <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-primaryAccent">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start min-h-[300px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                key={item.id}
                className="glass-panel border border-white/5 rounded-[20px] overflow-hidden p-2.5 relative shadow-lg flex flex-col justify-between group hover:border-primaryAccent/30 transition-all duration-350 bg-darkBg/60"
              >
                {/* Comparison Slider Frame */}
                <div className="aspect-[4/3] rounded-[14px] overflow-hidden relative bg-black/40 border border-white/5">
                  <ReactCompareSlider
                    itemOne={<ReactCompareSliderImage src={item.beforeImage} alt="Before Image" />}
                    itemTwo={<ReactCompareSliderImage src={item.afterImage} alt="After Image" />}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Floating tags */}
                  <div className="absolute top-3 left-3 bg-darkBg/80 backdrop-blur-md rounded px-2 py-0.5 text-[7px] text-textSecondary font-mono uppercase tracking-wider z-10 border border-white/5">
                    Before / After
                  </div>
                  <div className="absolute top-3 right-3 bg-primaryAccent text-darkBg font-black rounded px-2 py-0.5 text-[7px] uppercase tracking-wider z-10 font-sans shadow-md">
                    {item.category.replace('-', ' ')}
                  </div>
                </div>

                {/* Meta details */}
                <div className="p-3 text-left flex flex-col gap-1 mt-1">
                  <span className="text-[7.5px] text-textSecondary/50 font-mono uppercase">Completed {item.date}</span>
                  <h3 className="text-xs font-bold text-white tracking-wide group-hover:text-primaryAccent transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-textSecondary font-light leading-normal mt-0.5 line-clamp-2">
                    Professional pixel extraction and lighting matching designed to make the final output look natural and premium.
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredItems.length === 0 && (
            <div className="col-span-full py-16 text-center text-textSecondary/50 text-sm">
              No comparison showcases found for this category.
            </div>
          )}
        </motion.div>

      </div>
    </section>
  );
}
