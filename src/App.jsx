import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Data imports
import { initialFaq, initialPortfolio, initialServices, initialPricing, initialTestimonials } from './data/initialData';

// Component imports
import { getPortfolioItems, getServices, getPricingPackages, getTestimonials } from './lib/dbService';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import ParticleBg from './components/ParticleBg';
import FloatingWidget from './components/FloatingWidget';

// Consolidated Pages
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetails from './pages/ServiceDetails';
import Pricing from './pages/Pricing';
import BeforeAfter from './pages/BeforeAfter';
import About from './pages/About';
import Contact from './pages/Contact';

// Lucide icons
import { X, ArrowUpRight } from 'lucide-react';
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';

// Helper component to scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

// Preload helper to return a promise that resolves when image is fully cached
const preloadImages = (urls) => {
  return Promise.all(
    urls.map((url) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = url;
        img.onload = resolve;
        img.onerror = resolve; // Resolve anyway to not block app load if 1 image fails
      });
    })
  );
};

export default function App() {
  // Global States loaded from LocalStorage or Defaults
  const [portfolioItems, setPortfolioItems] = useState(() => {
    const cached = localStorage.getItem('myphotofix_portfolio_cache');
    return cached ? JSON.parse(cached) : initialPortfolio;
  });
  const [services, setServices] = useState(() => {
    const cached = localStorage.getItem('myphotofix_services_cache');
    return cached ? JSON.parse(cached) : initialServices;
  });
  const [pricingPackages, setPricingPackages] = useState(() => {
    const cached = localStorage.getItem('myphotofix_pricing_cache');
    return cached ? JSON.parse(cached) : initialPricing;
  });
  const [testimonials, setTestimonials] = useState(() => {
    const cached = localStorage.getItem('myphotofix_testimonials_cache');
    return cached ? JSON.parse(cached) : initialTestimonials;
  });
  const [appLoading, setAppLoading] = useState(() => {
    return !localStorage.getItem('myphotofix_portfolio_cache');
  });

  // Lightbox modal control (for RecentWork clicks)
  const [lightboxProject, setLightboxProject] = useState(null);

  // Load data asynchronously from dbService (Supabase with LocalStorage fallback)
  useEffect(() => {
    async function loadDataAndAssets() {
      try {
        // 1. Load DB state
        const portfolio = await getPortfolioItems();
        setPortfolioItems(portfolio);

        const svcs = await getServices();
        setServices(svcs);

        const pricing = await getPricingPackages();
        setPricingPackages(pricing);

        const reviews = await getTestimonials();
        setTestimonials(reviews);

        // Helper function to resolve dynamic showcase card images
        const getCardImage = (categoryId, fallbackUrl) => {
          if (!portfolio || portfolio.length === 0) return fallbackUrl;
          const match = portfolio.find(item => {
            const cat = item.category?.toLowerCase() || '';
            if (categoryId === 'background-remove') return cat === 'background-remove' || cat === 'background-replace';
            if (categoryId === 'wedding-invitation') return cat === 'wedding-invitation' || cat === 'wedding-cards' || cat === 'document-editing';
            if (categoryId === 'social-media') return cat === 'social-media-designs' || cat === 'social-media';
            if (categoryId === 'product-ad') return cat === 'product-ads';
            if (categoryId === 'old-photo-restore') return cat === 'old-photo-restore';
            if (categoryId === 'passport-photo') return cat === 'passport-photos';
            return false;
          });
          return match ? (match.image || match.afterImage || fallbackUrl) : fallbackUrl;
        };

        // Define critical hero images to preload
        const heroImageUrls = [
          "/stage-bg.png",
          getCardImage("background-remove", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=350&auto=format&fit=crop"),
          getCardImage("wedding-invitation", "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?q=80&w=350&auto=format&fit=crop"),
          getCardImage("social-media", "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=350&auto=format&fit=crop"),
          getCardImage("product-ad", "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=350&auto=format&fit=crop"),
          getCardImage("old-photo-restore", "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=350&auto=format&fit=crop&sat=-100"),
          getCardImage("passport-photo", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=350&auto=format&fit=crop"),
        ];

        // 2. Preload assets
        await preloadImages(heroImageUrls);
      } catch (err) {
        console.error("Failed to load database state or preload images:", err);
      } finally {
        // Guarantee loading state is cleared, preventing screen freeze under any error
        setAppLoading(false);
      }
    }
    loadDataAndAssets();
  }, []);

  const handleOpenOrder = (serviceName) => {
    const baseText = serviceName 
      ? `Hello MyPhotoFix! I am interested in ordering the "${serviceName}" service.`
      : `Hello MyPhotoFix! I would like to make an inquiry.`;
    const url = `https://wa.me/919100920018?text=${encodeURIComponent(baseText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Router>
      <ScrollToTop />
      <LoadingScreen isLoading={appLoading} />
      <div className="min-h-screen relative overflow-hidden bg-darkBg">
        <ParticleBg />
        <Navbar onOpenOrder={handleOpenOrder} />
        
        {/* Router Page Definitions */}
        <div className="pt-20">
          <Routes>
            <Route path="/" element={
              <Home 
                portfolioItems={portfolioItems}
                services={services}
                testimonials={testimonials}
                onOpenOrder={handleOpenOrder}
              />
            } />
            <Route path="/services" element={
              <Services 
                services={services} 
                onOpenOrder={handleOpenOrder} 
              />
            } />
            <Route path="/services/:id" element={
              <ServiceDetails 
                services={services} 
                portfolioItems={portfolioItems}
                onOpenOrder={handleOpenOrder} 
              />
            } />
            <Route path="/pricing" element={
              <Pricing 
                onOpenOrder={handleOpenOrder} 
              />
            } />
            <Route path="/before-after" element={
              <BeforeAfter portfolioItems={portfolioItems} services={services} />
            } />
            <Route path="/about" element={
              <About 
                onOpenOrder={handleOpenOrder} 
              />
            } />
            <Route path="/contact" element={
              <Contact onOpenOrder={handleOpenOrder} faqs={initialFaq} />
            } />
          </Routes>
        </div>

        <Footer />
        <FloatingWidget onOpenOrder={handleOpenOrder} />

        {/* Global Lightbox Modal for RecentWork clicks */}
        {lightboxProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div 
              onClick={() => setLightboxProject(null)}
              className="absolute inset-0 bg-darkBg/90 backdrop-blur-md"
            />

            <div className="glass-panel w-full max-w-3xl rounded-[24px] border border-primaryAccent/30 shadow-glow-cyan overflow-hidden relative z-10 text-white flex flex-col max-h-[90vh]">
              <div className="flex justify-between items-center px-6 py-4 border-b border-white/10 bg-darkSecondary/40 text-left">
                <div>
                  <span className="text-[10px] text-primaryAccent font-bold uppercase tracking-widest font-mono">
                    {lightboxProject.category.replace('-', ' ')}
                  </span>
                  <h3 className="text-base font-bold text-white tracking-wide mt-0.5">{lightboxProject.title}</h3>
                </div>
                <button
                  onClick={() => setLightboxProject(null)}
                  className="text-textSecondary hover:text-primaryAccent p-1.5 rounded-lg hover:bg-white/5 transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6">
                <div className="border border-white/5 rounded-[24px] overflow-hidden bg-black/45 p-2 flex items-center justify-center">
                  {lightboxProject.beforeImage && lightboxProject.afterImage ? (
                    <div className="aspect-[4/3] w-full max-h-[50vh] rounded-[20px] overflow-hidden relative">
                      <ReactCompareSlider
                        itemOne={<ReactCompareSliderImage src={lightboxProject.beforeImage} alt="Before Image" />}
                        itemTwo={<ReactCompareSliderImage src={lightboxProject.afterImage} alt="After Image" />}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="max-h-[50vh] overflow-hidden rounded-[20px] w-full relative">
                      <img 
                        src={lightboxProject.image} 
                        alt={lightboxProject.title} 
                        className="w-full object-contain"
                      />
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center bg-darkSecondary/10 rounded-[20px] p-4 border border-white/5">
                  <div className="text-left">
                    <p className="text-xs text-textSecondary font-light">Completed Date</p>
                    <p className="text-sm font-bold text-white mt-0.5">{lightboxProject.date}</p>
                  </div>

                  <button
                    onClick={() => {
                      const title = lightboxProject.title;
                      setLightboxProject(null);
                      handleOpenOrder(title);
                    }}
                    className="flex items-center gap-2.5 bg-gradient-to-r from-primaryAccent to-glowAccent text-darkBg font-black px-8 py-4 rounded-full text-xs tracking-wider uppercase shadow-glow-cyan hover:shadow-glow-cyan-lg hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                  >
                    Hire for this Service
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </Router>
  );
}
