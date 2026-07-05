import React from 'react';
import { ShieldCheck, MessageCircle } from 'lucide-react';

export default function Pricing({ onOpenOrder }) {
  return (
    <section 
      id="pricing" 
      className="py-24 md:py-32 bg-darkBg relative overflow-hidden flex flex-col items-center justify-center min-h-[90vh] lg:min-h-[calc(100vh-80px)]"
    >
      {/* Background CSS Grid Pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40 css-grid-bg" />

      {/* Background soft glow flares */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[300px] bg-primaryAccent/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="w-full max-w-[1280px] mx-auto px-6 flex flex-col gap-8 md:gap-10 z-10 relative">
        
        {/* Header Block */}
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="text-[10px] text-primaryAccent font-black uppercase tracking-[0.2em] px-3.5 py-1 border border-primaryAccent/10 bg-primaryAccent/5 rounded-full">
            Transparent Rates
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans leading-none">
            Rates & Process
          </h2>
          <p className="text-xs sm:text-sm text-textSecondary font-light max-w-xl leading-relaxed mt-1">
            We value high craftsmanship. Basic edits start at ₹99, with final rates decided based on custom requirements.
          </p>
        </div>

        {/* Centered Glowing Pricing Card */}
        <div className="max-w-4xl mx-auto w-full relative group">
          <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-r from-primaryAccent to-glowAccent opacity-15 blur-xl group-hover:opacity-25 transition-opacity duration-500 -z-10" />
          
          <div className="glass-panel rounded-[30px] p-6 sm:p-8 md:p-10 border border-primaryAccent/15 bg-[#080706]/95 flex flex-col relative shadow-[0_20px_50px_rgba(0,0,0,0.8),_0_0_20px_rgba(255,122,0,0.04)] bg-darkBg/60">
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Price Details */}
              <div className="md:col-span-6 flex flex-col text-left gap-4">
                <div>
                  <span className="inline-block bg-primaryAccent/10 border border-primaryAccent/30 text-primaryAccent font-black text-[9px] uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                    Starting Price Only
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-6xl md:text-7xl font-black text-white font-sans tracking-tighter" style={{ textShadow: "0 0 15px rgba(255,106,0,0.25)" }}>
                      ₹99
                    </span>
                    <span className="text-xs text-textSecondary uppercase tracking-widest font-bold font-mono">
                      Starting Price
                    </span>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-white/10" />

                <div className="flex flex-col gap-2">
                  <h4 className="text-xs font-black text-primaryAccent uppercase tracking-widest font-sans">Every project is different</h4>
                  <p className="text-xs text-textSecondary font-light leading-relaxed">
                    After you contact us on WhatsApp, we will first understand your requirements, review the work, and then provide the final price based on the complexity of the service. Basic services start from ₹99.
                  </p>
                </div>

                <button
                  onClick={() => onOpenOrder("General Inquiry")}
                  className="w-full py-3.5 mt-2 bg-gradient-to-r from-primaryAccent to-glowAccent text-darkBg font-black text-xs tracking-wider uppercase rounded-full shadow-md hover:scale-[1.01] transition-transform cursor-pointer flex items-center justify-center gap-2"
                >
                  <MessageCircle size={14} />
                  Order via WhatsApp
                </button>
              </div>

              {/* Right Column: How It Works */}
              <div className="md:col-span-6 flex flex-col text-left border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
                <h3 className="text-xs font-black uppercase tracking-widest text-white mb-4 border-b border-white/5 pb-2 font-sans flex items-center gap-2">
                  <ShieldCheck size={14} className="text-primaryAccent" />
                  How It Works
                </h3>
                
                <div className="flex flex-col gap-4 font-light">
                  <div className="flex gap-3 items-start">
                    <span className="w-5 h-5 rounded-full bg-primaryAccent/10 border border-primaryAccent/30 text-primaryAccent font-mono text-[10px] font-bold flex items-center justify-center shrink-0">1</span>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Contact us on WhatsApp</h4>
                      <p className="text-[10px] text-textSecondary/85 mt-0.5">Click the order button to initiate contact instantly.</p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <span className="w-5 h-5 rounded-full bg-primaryAccent/10 border border-primaryAccent/30 text-primaryAccent font-mono text-[10px] font-bold flex items-center justify-center shrink-0">2</span>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Share files & specs</h4>
                      <p className="text-[10px] text-textSecondary/85 mt-0.5">Send the photos or files with details of your request.</p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <span className="w-5 h-5 rounded-full bg-primaryAccent/10 border border-primaryAccent/30 text-primaryAccent font-mono text-[10px] font-bold flex items-center justify-center shrink-0">3</span>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Get a transparent quote</h4>
                      <p className="text-[10px] text-textSecondary/85 mt-0.5">We assess complexity and share a direct, transparent rate.</p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <span className="w-5 h-5 rounded-full bg-primaryAccent/10 border border-primaryAccent/30 text-primaryAccent font-mono text-[10px] font-bold flex items-center justify-center shrink-0">4</span>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Project approval & delivery</h4>
                      <p className="text-[10px] text-textSecondary/85 mt-0.5">We process edits with pixel-precision and express delivery.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
