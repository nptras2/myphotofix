import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import { ChevronRight, ArrowLeft, Check, HelpCircle, PhoneCall } from 'lucide-react';

export default function ServiceDetails({ services, portfolioItems = [], onOpenOrder }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const service = services.find(s => s.id === id);

  useEffect(() => {
    // If service not found, redirect to home page
    if (!service) {
      navigate('/');
    }
  }, [service, navigate]);

  if (!service) return null;

  // Filter comparison works from portfolio matching this service id
  const comparisons = portfolioItems.filter(
    item => item.category === service.id && item.beforeImage && item.afterImage
  );
  const mainComparison = comparisons[0] || null;

  // JSON-LD Structured Data for Google Rich Snippets
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": `${service.title} Services`,
    "description": service.description,
    "image": service.image || "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    "offers": {
      "@type": "Offer",
      "price": service.pricing?.replace(/\D/g, "") || "99",
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "LocalBusiness",
        "name": "MyPhotoFix"
      }
    }
  };

  const pageUrl = `https://myphotofix.in/services/${service.id}`;

  return (
    <div className="min-h-screen pt-28 pb-16 bg-darkBg text-white px-4 sm:px-6 lg:px-8 font-sans relative">
      {/* Helmet SEO Tags */}
      <Helmet>
        <title>{`${service.title} | MyPhotoFix`}</title>
        <meta name="description" content={`Professional ${service.title} services. ${service.description} Express delivery, high-quality. Order now via WhatsApp!`} />
        <link rel="canonical" href={pageUrl} />
        
        {/* Open Graph Tags */}
        <meta property="og:type" content="product" />
        <meta property="og:title" content={`${service.title} | MyPhotoFix`} />
        <meta property="og:description" content={service.description} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={service.image || ""} />

        {/* Structured Data Script */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      {/* Floating background details */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[300px] bg-primaryAccent/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        {/* Breadcrumbs / Back button */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-textSecondary">
          <Link to="/" className="hover:text-primaryAccent transition-colors">Home</Link>
          <ChevronRight size={12} className="text-white/30" />
          <span className="hover:text-primaryAccent transition-colors cursor-pointer" onClick={() => navigate('/services')}>Services</span>
          <ChevronRight size={12} className="text-white/30" />
          <span className="text-primaryAccent">{service.title}</span>
        </div>

        <Link 
          to="/services" 
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-textSecondary hover:text-primaryAccent transition-colors w-fit group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Back to Services
        </Link>

        {/* Two-Column Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-4">
          
          {/* Left Column: Descriptions & Details */}
          <div className={mainComparison ? "lg:col-span-6 flex flex-col gap-6 text-left" : "lg:col-span-12 flex flex-col gap-6 text-left"}>
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight font-sans">
                {service.title}
              </h1>
            </div>

            <p className="text-sm sm:text-base text-textSecondary leading-relaxed font-light">
              {service.details}
            </p>

            {/* Deliverables Checklist */}
            {service.bullets && service.bullets.length > 0 && (
              <div className="flex flex-col gap-3 mt-2 bg-darkSecondary/10 border border-white/5 rounded-2xl p-6 glass-panel">
                <h3 className="text-xs font-black uppercase tracking-widest text-white border-b border-white/5 pb-2.5">
                  What's Included
                </h3>
                <ul className="flex flex-col gap-3 text-xs text-textSecondary">
                  {service.bullets.map((bullet, index) => (
                    <li key={index} className="flex items-start gap-2.5 leading-normal">
                      <span className="w-5 h-5 rounded-md border border-primaryAccent/30 bg-darkSecondary flex items-center justify-center text-primaryAccent shrink-0 mt-0.5">
                        <Check size={11} strokeWidth={3} />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA action buttons */}
            <div className="flex flex-wrap gap-4 mt-2">
              <button
                onClick={() => onOpenOrder(service.title)}
                className="flex items-center gap-2 bg-gradient-to-r from-primaryAccent to-glowAccent text-darkBg font-black px-7 py-4 rounded-xl text-xs tracking-widest uppercase shadow-glow-cyan hover:shadow-glow-cyan-lg hover:scale-[1.02] transition-all"
              >
                <PhoneCall size={14} />
                Order this Service
              </button>
            </div>
          </div>

          {/* Right Column: Comparison Slider */}
          {mainComparison && (
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="glass-panel border border-primaryAccent/20 rounded-3xl overflow-hidden p-3 relative shadow-glow-cyan">
                <div className="absolute top-6 left-6 bg-darkBg/90 backdrop-blur-md rounded-lg px-2.5 py-1 text-[9px] text-textSecondary font-mono uppercase tracking-wider z-10 border border-white/5">
                  Before / After
                </div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                  <ReactCompareSlider
                    itemOne={<ReactCompareSliderImage src={mainComparison.beforeImage} alt="Before View" />}
                    itemTwo={<ReactCompareSliderImage src={mainComparison.afterImage} alt="After View" />}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-[10px] text-center text-textSecondary mt-2.5 italic">
                  Drag the slider handle to view the visual comparison layout.
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Local FAQs Section */}
        {service.faqs && service.faqs.length > 0 && (
          <div className="mt-12 border-t border-white/5 pt-12 text-left">
            <h2 className="text-2xl font-bold tracking-tight text-white mb-6">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.faqs.map((faq, index) => (
                <div 
                  key={index}
                  className="glass-panel border border-white/5 rounded-2xl p-5 flex gap-3.5 relative overflow-hidden"
                >
                  <div className="text-primaryAccent shrink-0 mt-0.5">
                    <HelpCircle size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-wide">{faq.q}</h4>
                    <p className="text-xs text-textSecondary leading-relaxed mt-2 font-light">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
