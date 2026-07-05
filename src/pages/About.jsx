import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  ArrowUpRight, 
  UserCheck, 
  Send, 
  Calendar, 
  Edit3, 
  CheckCircle, 
  Heart, 
  Clock, 
  Layers, 
  DollarSign, 
  Sparkles, 
  Headphones 
} from 'lucide-react';

export default function About({ onOpenOrder }) {
  const chooseUsCards = [
    {
      title: "Affordable Starting Price ₹99",
      desc: "High craftsmanship shouldn't be gated. Basic layout adjustments and crops start at an entry rate of ₹99.",
      icon: <DollarSign size={20} className="text-primaryAccent" />
    },
    {
      title: "Fast Delivery",
      desc: "Most task revisions are processed and shared back in under 24 hours without cutting layout corners.",
      icon: <Clock size={20} className="text-primaryAccent" />
    },
    {
      title: "Personal Attention",
      desc: "Every single photograph, document, or resume is handled personally with strict attention to your details.",
      icon: <UserCheck size={20} className="text-primaryAccent" />
    },
    {
      title: "High Quality Output",
      desc: "Subtle pixel color matching, clean outline margins, and print-ready file layouts for maximum impact.",
      icon: <Sparkles size={20} className="text-primaryAccent" />
    },
    {
      title: "Unlimited Creativity",
      desc: "From old photograph colorizations to modern ATS resume designs, we blend tools and style seamlessly.",
      icon: <Layers size={20} className="text-primaryAccent" />
    },
    {
      title: "Friendly Client Support",
      desc: "Enjoy direct and collaborative discussion via WhatsApp before completing payment for watermarked edits.",
      icon: <Headphones size={20} className="text-primaryAccent" />
    }
  ];

  const stats = [
    { value: "1000+", label: "Projects Completed" },
    { value: "500+", label: "Happy Clients" },
    { value: "24/7", label: "Client Support" },
    { value: "100%", label: "Passion Driven" }
  ];

  const timelineSteps = [
    { title: "Client Shares Requirement", desc: "Send your files and design requirements to us via WhatsApp.", icon: <Send size={16} /> },
    { title: "Discussion & Planning", desc: "We review details and align on the final project cost and terms.", icon: <Calendar size={16} /> },
    { title: "Professional Editing", desc: "Our lead designer starts editing using pixel-precise creative suites.", icon: <Edit3 size={16} /> },
    { title: "Review & Revisions", desc: "You inspect a watermarked preview and request any necessary revisions.", icon: <MessageSquare size={16} /> },
    { title: "Final Delivery", desc: "Once approved and payment is completed, clean files are delivered.", icon: <CheckCircle size={16} /> }
  ];

  return (
    <div className="bg-darkBg overflow-hidden min-h-screen text-white font-sans relative">
      
      {/* High-performance CSS Grid Pattern Background (No Canvas RippleGrid overhead) */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40 css-grid-bg" />

      {/* 1. HERO SECTION */}
      <section className="relative h-[90vh] sm:h-screen w-full flex items-center justify-center border-b border-white/5 overflow-hidden bg-transparent z-10">
        
        <div className="w-full max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center relative">
          
          {/* Left Block */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-left">
            <span className="text-[10px] text-primaryAccent font-black uppercase tracking-[0.2em] px-4 py-1.5 border border-primaryAccent/20 bg-primaryAccent/5 rounded-full w-fit">
              About Studio
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none text-white">
              About EditVerse <span className="text-primaryAccent">Studio</span>
            </h1>
            <p className="text-base sm:text-lg text-textSecondary font-light leading-relaxed max-w-xl">
              "Transforming memories, photographs, and ideas into meaningful digital masterpieces."
            </p>
            <p className="text-xs sm:text-sm text-textSecondary/80 font-light leading-relaxed max-w-xl">
              Every photo tells a story. Every design carries a purpose. EditVerse Studio was created with one mission — to bring memories back to life and help individuals and businesses present themselves beautifully through professional editing and digital design.
            </p>
            <div className="flex flex-wrap gap-4 mt-2">
              <Link
                to="/before-after"
                className="flex items-center gap-2 bg-gradient-to-r from-primaryAccent to-glowAccent text-darkBg font-black px-8 py-4 rounded-full text-xs tracking-wider uppercase shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                View My Work
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right Block: Premium Logo Showcase Area */}
          <div className="lg:col-span-6 flex items-center justify-center relative min-h-[320px] lg:min-h-[420px] w-full">
            
            <div className="absolute w-80 h-80 rounded-full bg-primaryAccent/10 blur-[100px] pointer-events-none -z-10 animate-pulse" />
            
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute w-80 h-80 rounded-full border border-dashed border-primaryAccent/20 pointer-events-none"
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
              className="absolute w-64 h-64 rounded-full border border-primaryAccent/10 pointer-events-none"
            />
            
            <motion.div
              animate={{ rotate: 180 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute w-54 h-54 rounded-full border border-dotted border-primaryAccent/25 pointer-events-none"
            />

            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="w-48 h-48 sm:w-52 sm:h-52 rounded-full border border-primaryAccent/30 bg-darkBg/90 backdrop-blur-xl relative flex items-center justify-center shadow-[0_0_40px_rgba(255,122,0,0.12),_inset_0_0_20px_rgba(255,122,0,0.05)] cursor-pointer group"
            >
              <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-primaryAccent/5 to-transparent border border-white/5" />
              
              <div className="flex flex-col items-center justify-center text-center opacity-40 group-hover:opacity-60 transition-opacity">
                <span className="text-[10px] uppercase tracking-[0.3em] text-primaryAccent font-black font-mono">EDITVERSE</span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-white/50 mt-1">STUDIO</span>
              </div>
              
              <div className="absolute inset-0 rounded-full border border-white/5 group-hover:border-primaryAccent/20 transition-colors" />
            </motion.div>

            {/* Floating particles */}
            {[
              { size: 4, x: -100, y: -90, delay: 0 },
              { size: 6, x: 110, y: -110, delay: 1.2 },
              { size: 3, x: -120, y: 80, delay: 0.6 },
              { size: 5, x: 130, y: 90, delay: 1.8 },
              { size: 4, x: 15, y: -140, delay: 2.4 },
              { size: 3, x: -25, y: 130, delay: 3 },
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

      {/* 2. STORY SECTION */}
      <section className="py-16 sm:py-24 border-b border-white/5 relative bg-darkBg/60 backdrop-blur-[2px] z-10">
        <div className="w-full max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="text-[10px] text-primaryAccent font-black uppercase tracking-[0.2em] px-3.5 py-1.5 border border-primaryAccent/20 bg-primaryAccent/5 rounded-full w-fit">
              Story
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight font-sans">
              The Story Behind EditVerse Studio
            </h2>
            <p className="text-sm sm:text-base text-textSecondary font-light leading-relaxed">
              What started as a passion for photo editing slowly evolved into a professional creative studio. Over time, EditVerse Studio has helped clients restore precious memories, create stunning digital designs, prepare professional documents, and build strong visual identities.
            </p>
            <p className="text-xs sm:text-sm text-textSecondary/80 font-light leading-relaxed mt-2">
              Every project is handled personally with care, creativity, and attention to detail. We do not compromise on visual execution, and we treat every client's memory or visual concept as a piece of digital art.
            </p>
          </div>

          {/* Right Visual (Interactive stacked layout comparison) */}
          <div className="lg:col-span-5 flex items-center justify-center relative min-h-[300px]">
            <div className="relative w-72 h-80 bg-neutral-950/40 rounded-[28px] border border-white/5 p-4 overflow-hidden flex items-center justify-center shadow-2xl">
              
              {/* Stack 1 (Before) */}
              <motion.div
                animate={{ 
                  rotateZ: [-2, -4, -2],
                  x: [-15, -20, -15]
                }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute w-52 h-64 rounded-2xl bg-neutral-900 border border-white/10 overflow-hidden shadow-lg p-2 origin-bottom-left"
              >
                <div className="w-full h-full rounded-xl bg-neutral-950 overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400&auto=format&fit=crop&blur=30" 
                    className="w-full h-full object-cover opacity-50"
                    alt="Original"
                  />
                  <div className="absolute top-2 left-2 bg-darkBg/95 px-2 py-0.5 rounded text-[8px] text-textSecondary font-mono uppercase">
                    Original
                  </div>
                </div>
              </motion.div>

              {/* Stack 2 (After) */}
              <motion.div
                animate={{ 
                  rotateZ: [2, 4, 2],
                  x: [15, 20, 15]
                }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute w-52 h-64 rounded-2xl bg-darkSecondary/80 border border-primaryAccent/30 overflow-hidden shadow-[0_10px_35px_rgba(255,122,0,0.15)] p-2 origin-bottom-right z-10"
              >
                <div className="w-full h-full rounded-xl bg-neutral-950 overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400&auto=format&fit=crop" 
                    className="w-full h-full object-cover"
                    alt="Polished"
                  />
                  <div className="absolute top-2 right-2 bg-primaryAccent text-darkBg px-2 py-0.5 rounded text-[8px] font-black uppercase">
                    Polished
                  </div>
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </section>

      {/* 3. SERVICES TIMELINE SECTION */}
      <section className="py-16 sm:py-24 border-b border-white/5 relative overflow-hidden bg-darkBg/30 backdrop-blur-[1px] z-10">
        <div className="w-full max-w-[1280px] mx-auto px-6 flex flex-col gap-12 sm:gap-16">
          
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="text-[10px] text-primaryAccent font-black uppercase tracking-[0.2em] px-3.5 py-1.5 border border-primaryAccent/20 bg-primaryAccent/5 rounded-full w-fit">
              Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-none font-sans">
              Our Creative Process
            </h2>
            <p className="text-sm text-textSecondary font-light max-w-xl mt-1 leading-relaxed">
              We follow a strict quality-controlled path to ensure you approve the design before completing payment.
            </p>
          </div>

          {/* Timeline Grid layout */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
            <div className="hidden md:block absolute top-7 left-10 right-10 h-[1.5px] bg-gradient-to-r from-primaryAccent/10 via-primaryAccent/50 to-primaryAccent/10 -z-10" />

            {timelineSteps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="w-14 h-14 rounded-full bg-darkSecondary border border-primaryAccent/20 text-primaryAccent flex items-center justify-center mb-5 group-hover:border-primaryAccent group-hover:bg-primaryAccent group-hover:text-darkBg transition-all duration-350 shadow-glow-orange-sm">
                  {step.icon}
                </div>
                <span className="text-[9px] text-primaryAccent font-black font-mono uppercase tracking-widest mb-1.5">
                  Step 0{idx + 1}
                </span>
                <h3 className="text-sm font-extrabold text-white mb-2 group-hover:text-primaryAccent transition-colors">
                  {step.title}
                </h3>
                <p className="text-[11px] text-textSecondary font-light leading-relaxed px-4">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. WHY CHOOSE US CARDS */}
      <section className="py-16 sm:py-24 relative bg-darkBg/60 backdrop-blur-[2px] border-b border-white/5 z-10">
        <div className="w-full max-w-[1280px] mx-auto px-6 flex flex-col gap-12 sm:gap-16">
          
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="text-[10px] text-primaryAccent font-black uppercase tracking-[0.2em] px-3.5 py-1.5 border border-primaryAccent/20 bg-primaryAccent/5 rounded-full w-fit">
              Benefits
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-none font-sans">
              Designed For Visual Quality
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {chooseUsCards.map((card, idx) => (
              <div 
                key={idx}
                className="glass-panel border border-white/5 bg-darkBg/20 rounded-[28px] p-8 flex flex-col gap-4 text-left group hover:border-primaryAccent/30 hover:shadow-[0_10px_40px_rgba(255,106,0,0.04)] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-darkSecondary border border-white/5 flex items-center justify-center text-primaryAccent group-hover:border-primaryAccent/30 transition-all">
                  {card.icon}
                </div>
                <h3 className="text-base font-extrabold text-white group-hover:text-primaryAccent transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs text-textSecondary font-light leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. METRIC STATS */}
      <section className="py-12 sm:py-16 bg-darkSecondary/10 relative z-10 border-b border-white/5">
        <div className="w-full max-w-[1280px] mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <span className="text-3xl sm:text-4xl md:text-5xl font-black text-primaryAccent tracking-tight font-sans">
                {stat.value}
              </span>
              <span className="text-[10px] text-textSecondary uppercase tracking-widest font-mono mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 6. ABOUT CTA BANNER */}
      <section className="py-16 sm:py-24 relative overflow-hidden z-10 bg-gradient-to-b from-darkBg to-neutral-950">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[150px] bg-primaryAccent/5 rounded-full blur-[110px] pointer-events-none -z-10 animate-pulse" />

        <div className="w-full max-w-[1280px] mx-auto px-6 flex flex-col items-center text-center gap-6 relative">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white max-w-xl leading-tight">
            Have a photo or project in mind?
          </h2>
          <p className="text-xs sm:text-sm text-textSecondary/80 font-light max-w-md leading-relaxed">
            Let's discuss details and create a watermark draft edit on WhatsApp before you pay.
          </p>

          <button
            onClick={() => onOpenOrder("About Page Story CTA")}
            className="flex items-center gap-2 bg-gradient-to-r from-primaryAccent to-glowAccent text-darkBg font-black px-8 py-4 rounded-full text-xs tracking-wider uppercase shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer mt-2"
          >
            Start Project Chat
          </button>
        </div>
      </section>

    </div>
  );
}
