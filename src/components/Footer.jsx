import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Mail, MapPin, Clock } from 'lucide-react';
import { contactDetails } from '../data/initialData';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [openSection, setOpenSection] = useState(null); // 'links', 'services', 'contact', or null

  const toggleSection = (sectionName) => {
    setOpenSection(openSection === sectionName ? null : sectionName);
  };



  // Inline SVGs for brand icons to avoid Lucide brand icon deprecation issues
  const socialLinks = [
    { 
      icon: (
        <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      ), 
      url: "https://instagram.com/myphotofix.in", 
      label: "Instagram" 
    },
    { 
      icon: (
        <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ), 
      url: "https://facebook.com/myphotofix.in", 
      label: "Facebook" 
    },
    { 
      icon: (
        <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ), 
      url: "https://youtube.com/@myphotofix.in", 
      label: "YouTube" 
    },
    { 
      icon: <MessageCircle size={18} />, 
      url: `https://wa.me/${contactDetails.whatsappNumber.replace('+', '')}`, 
      label: "WhatsApp" 
    }
  ];

  return (
    <footer className="bg-darkSecondary/20 border-t border-primaryAccent/10 pt-16 pb-8 px-4 sm:px-6 lg:px-8 font-sans relative overflow-hidden">
      {/* Top boundary orange glow light bridge */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[100px] bg-primaryAccent/10 rounded-full blur-[80px] pointer-events-none z-10" />
      {/* Top gradient mask fading to pure black */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-darkBg to-transparent pointer-events-none z-10" />

      {/* Glow highlight in backdrop */}
      <div className="absolute -bottom-36 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-primaryAccent/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 relative z-20">
        
        {/* Brand Block */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2 group w-fit">
            <img 
              src="/logo.jpg" 
              alt="MyPhotoFix Logo" 
              className="w-9 h-9 rounded-xl border border-primaryAccent/35 object-cover shadow-[0_0_8px_rgba(255,106,0,0.15)] group-hover:border-primaryAccent transition-all duration-300"
            />
            <span className="text-lg font-bold tracking-wider text-white">
              MyPhoto<span className="text-primaryAccent font-light">Fix</span>
            </span>
          </Link>
          <p className="text-xs text-textSecondary leading-relaxed">
            Premium photo editing, restoration, digital design and layouts. Preserving memories and delivering magazine-grade visuals.
          </p>
          {/* Socials */}
          <div className="flex items-center gap-3 mt-2">
            {socialLinks.map((item, idx) => (
              <a
                key={idx}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center text-textSecondary hover:text-primaryAccent hover:border-primaryAccent/50 hover:bg-primaryAccent/5 hover:shadow-[0_0_8px_rgba(0,217,255,0.2)] transition-all duration-300"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-1 lg:gap-0">
          <button 
            onClick={() => toggleSection('links')}
            className="flex items-center justify-between w-full lg:w-auto text-left py-2.5 lg:py-0 border-b border-white/5 lg:border-none focus:outline-none group/btn cursor-pointer"
          >
            <h4 className="text-white font-bold text-sm tracking-wider uppercase lg:mb-5">Quick Links</h4>
            <svg className={`w-4 h-4 text-primaryAccent transition-transform lg:hidden ${openSection === 'links' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className={`overflow-hidden transition-all duration-300 lg:h-auto lg:opacity-100 ${openSection === 'links' ? 'max-h-52 opacity-100 mt-3' : 'max-h-0 opacity-0 lg:max-h-none'} lg:max-h-none lg:mt-0`}>
            <ul className="flex flex-col gap-3 py-1 lg:py-0">
              {[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: "Pricing", path: "/pricing" },
                { name: "Before & After", path: "/before-after" },
                { name: "About", path: "/about" },
                { name: "Contact", path: "/contact" }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    className="text-xs text-textSecondary hover:text-primaryAccent transition-colors font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Services List */}
        <div className="flex flex-col gap-1 lg:gap-0">
          <button 
            onClick={() => toggleSection('services')}
            className="flex items-center justify-between w-full lg:w-auto text-left py-2.5 lg:py-0 border-b border-white/5 lg:border-none focus:outline-none group/btn cursor-pointer"
          >
            <h4 className="text-white font-bold text-sm tracking-wider uppercase lg:mb-5">Core Services</h4>
            <svg className={`w-4 h-4 text-primaryAccent transition-transform lg:hidden ${openSection === 'services' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className={`overflow-hidden transition-all duration-300 lg:h-auto lg:opacity-100 ${openSection === 'services' ? 'max-h-52 opacity-100 mt-3' : 'max-h-0 opacity-0 lg:max-h-none'} lg:max-h-none lg:mt-0`}>
            <ul className="flex flex-col gap-3 py-1 lg:py-0">
              {[
                { name: "Background Removal", path: "/services/background-remove" },
                { name: "Photo Restoration", path: "/services/photo-restoration" },
                { name: "Family Photo Editing", path: "/services/family-edit" },
                { name: "Product Advertisement", path: "/services/product-ads" },
                { name: "Photo Retouching", path: "/services/photo-retouching" }
              ].map((srv, idx) => (
                <li key={idx}>
                  <Link
                    to={srv.path}
                    className="text-xs text-textSecondary hover:text-primaryAccent transition-colors font-medium"
                  >
                    {srv.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact info */}
        <div className="flex flex-col gap-1 lg:gap-4">
          <button 
            onClick={() => toggleSection('contact')}
            className="flex items-center justify-between w-full lg:w-auto text-left py-2.5 lg:py-0 border-b border-white/5 lg:border-none focus:outline-none group/btn cursor-pointer"
          >
            <h4 className="text-white font-bold text-sm tracking-wider uppercase lg:mb-1">Get In Touch</h4>
            <svg className={`w-4 h-4 text-primaryAccent transition-transform lg:hidden ${openSection === 'contact' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className={`overflow-hidden transition-all duration-300 lg:h-auto lg:opacity-100 ${openSection === 'contact' ? 'max-h-52 opacity-100 mt-3' : 'max-h-0 opacity-0 lg:max-h-none'} lg:max-h-none lg:mt-0`}>
            <div className="flex flex-col gap-3 text-xs text-textSecondary py-1 lg:py-0">
              <div className="flex items-start gap-2.5">
                <Mail size={15} className="text-primaryAccent shrink-0 mt-0.5" />
                <span>{contactDetails.emailAddress}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin size={15} className="text-primaryAccent shrink-0 mt-0.5" />
                <span>{contactDetails.officeLocation}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock size={15} className="text-primaryAccent shrink-0 mt-0.5" />
                <span>{contactDetails.businessHours}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Document Service Disclaimer Card */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 text-left text-white/45 text-[10px] sm:text-xs leading-relaxed">
          <p className="font-bold text-white/70 uppercase tracking-widest mb-1.5 text-[9px]">Document Service Disclaimer</p>
          MyPhotoFix provides document formatting, layout, typing, and digital design services only. Clients are solely responsible for the authenticity, legality, accuracy, and use of any content or documents submitted. MyPhotoFix shall not be held responsible for misuse, misrepresentation, or illegal use of any edited or formatted documents.
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
        <p className="text-[10px] text-textSecondary/75">
          &copy; {currentYear} MyPhotoFix. All rights reserved. Premium Creative Studio.
        </p>
        <div className="flex gap-6 text-[10px] text-textSecondary/75">
          <a href="#" className="hover:text-primaryAccent transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primaryAccent transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
