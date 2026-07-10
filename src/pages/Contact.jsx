import React, { useState, useRef } from 'react';
import { Mail, PhoneCall, Clock, Send, Upload, Check, AlertCircle, MessageCircle, ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { contactDetails } from '../data/initialData';
import confetti from 'canvas-confetti';

const InstagramIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

// Inline FAQ Accordion component
function FAQSection({ faqs = [] }) {
  const [openIdx, setOpenIdx] = useState(null);

  const toggleFAQ = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section 
      id="faq" 
      className="py-12 sm:py-16 border-t border-white/5 relative overflow-hidden text-left"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-primaryAccent/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="w-full max-w-4xl mx-auto px-6 flex flex-col gap-12">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="text-[10px] text-primaryAccent font-black uppercase tracking-[0.2em] px-3.5 py-1.5 border border-primaryAccent/20 bg-primaryAccent/5 rounded-full">
            FAQ Help
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-textSecondary font-light max-w-xl leading-relaxed mt-1">
            Find answers to common questions about our delivery times, edits, image formats, and order processes.
          </p>
        </div>

        <div className="flex flex-col gap-3.5 mt-2 w-full">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx}
                className={`glass-panel border rounded-[24px] overflow-hidden transition-all duration-300 ${
                  isOpen 
                    ? "border-primaryAccent bg-darkSecondary/35 shadow-[0_0_12px_rgba(0,217,255,0.08)]" 
                    : "border-white/5 bg-darkSecondary/10 hover:border-primaryAccent/20"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-5 text-sm sm:text-base font-bold text-white text-left focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle size={18} className={`shrink-0 transition-colors ${isOpen ? "text-primaryAccent" : "text-textSecondary"}`} />
                    <span>{item.q}</span>
                  </div>
                  <ChevronDown 
                    size={18} 
                    className={`text-textSecondary hover:text-primaryAccent shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-primaryAccent" : ""}`} 
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-textSecondary leading-relaxed border-t border-white/5 font-light">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Contact({ onOpenOrder, faqs = [] }) {
  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // numeric only
    if (value.length <= 10) {
      setPhone(value);
    }
  };
  const [service, setService] = useState('Background Removal');
  const [message, setMessage] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [compressedBase64, setCompressedBase64] = useState('');
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const fileInputRef = useRef(null);

  const servicesList = [
    "Background Removal",
    "Photo Restoration",
    "Family Photo Editing",
    "Object Removal",
    "Passport Photos",
    "Resume Design",
    "Product Advertisement Design",
    "Social Media Design",
    "Image Enhancement",
    "Photo Retouching",
    "Other"
  ];

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setErrorMsg("Image size exceeds 2MB limit.");
      setImageFile(null);
      setCompressedBase64('');
      return;
    }

    setErrorMsg('');
    setImageFile(file);
    setUploading(true);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 400;
        const MAX_HEIGHT = 400;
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

        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.7);
        setCompressedBase64(compressedDataUrl);
        setUploading(false);
      };
    };
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg("Please fill out Name, Phone, and Email fields.");
      return;
    }
    if (phone.length !== 10) {
      setErrorMsg("Please enter a valid 10-digit WhatsApp number.");
      return;
    }

    setErrorMsg('');
    const fullPhone = `${countryCode} ${phone}`;

    // Save to localStorage
    const newInquiry = {
      id: Date.now(),
      name,
      phone: fullPhone,
      email,
      service,
      message,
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
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#FF6A00', '#FF7B1A', '#FF8C32']
    });

    setSuccessMsg("Inquiry submitted successfully! Redirecting to WhatsApp...");
    
    const textMsg = `Hello MyPhotoFix! I submitted a contact inquiry:

*Name:* ${name}
*Phone:* ${fullPhone}
*Email:* ${email}
*Service Required:* ${service}
*Message:* ${message || 'No details.'}`;

    const waLink = `https://wa.me/${contactDetails.whatsappNumber.replace('+', '')}?text=${encodeURIComponent(textMsg)}`;
    
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setImageFile(null);
    setCompressedBase64('');

    setTimeout(() => {
      setSuccessMsg('');
      window.open(waLink, '_blank');
    }, 1800);
  };

  const socialContacts = [
    {
      name: "WhatsApp",
      handle: contactDetails.whatsappFormatted,
      url: `https://wa.me/${contactDetails.whatsappNumber.replace('+', '')}`,
      btnText: "Chat Now",
      icon: <MessageCircle size={28} />,
      colorClass: "hover:border-green-500/50 hover:shadow-[0_0_20px_rgba(34,197,94,0.15)] text-green-400"
    },
    {
      name: "Instagram",
      handle: "@myphotofix.in",
      url: "https://instagram.com/myphotofix.in",
      btnText: "Follow Us",
      icon: <InstagramIcon size={28} />,
      colorClass: "hover:border-pink-500/50 hover:shadow-[0_0_20px_rgba(236,72,153,0.15)] text-pink-400"
    },
    {
      name: "Facebook",
      handle: "myphotofix.in",
      url: "https://facebook.com/myphotofix.in",
      btnText: "Visit Page",
      icon: <FacebookIcon size={28} />,
      colorClass: "hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] text-blue-400"
    },
    {
      name: "Email Us",
      handle: contactDetails.emailAddress,
      url: `mailto:${contactDetails.emailAddress}`,
      btnText: "Send Mail",
      icon: <Mail size={28} />,
      colorClass: "hover:border-primaryAccent/50 hover:shadow-glow-cyan text-primaryAccent"
    }
  ];

  return (
    <div className="pt-16 sm:pt-20">
      <section 
        id="contact" 
        className="py-12 sm:py-16 md:py-24 relative overflow-hidden"
      >
        {/* Background CSS Grid Pattern */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40 css-grid-bg" />

        <div className="absolute top-1/2 right-0 w-[500px] h-[300px] bg-primaryAccent/5 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="w-full max-w-[1280px] mx-auto px-6 flex flex-col gap-14 relative z-10">
          
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="text-[10px] text-primaryAccent font-black uppercase tracking-[0.2em] px-3.5 py-1.5 border border-primaryAccent/20 bg-primaryAccent/5 rounded-full">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans leading-none">
              Connect Instantly
            </h2>
            <p className="text-sm text-textSecondary font-light max-w-xl leading-relaxed mt-1">
              Choose your preferred social platform for instant quotes, or submit the secure file-upload form.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Column: Direct Contacts */}
            <div className="lg:col-span-6 flex flex-col gap-5 text-left">
              <h3 className="text-lg font-bold text-white tracking-wide mb-1">Direct Social Contacts</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialContacts.map((card, idx) => (
                  <div
                    key={idx}
                    className={`glass-panel border border-white/5 p-6 rounded-[24px] flex flex-col justify-between gap-6 transition-all duration-300 group hover:-translate-y-1 bg-darkBg/60 ${card.colorClass}`}
                  >
                    <div className="flex flex-col gap-3">
                      <div className="w-12 h-12 rounded-xl bg-darkSecondary/80 border border-white/5 flex items-center justify-center transition-all group-hover:border-current">
                        {card.icon}
                      </div>
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-wider text-white">{card.name}</h4>
                        <p className="text-xs text-textSecondary truncate mt-1 font-mono">{card.handle}</p>
                      </div>
                    </div>

                    <a 
                      href={card.url}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2.5 bg-white/5 hover:bg-white/15 border border-white/10 text-white font-bold rounded-full text-center text-xs tracking-wider uppercase transition-colors"
                    >
                      {card.btnText}
                    </a>
                  </div>
                ))}
              </div>

              <div className="glass-panel border border-white/5 rounded-[24px] p-5 flex items-start gap-4 mt-1 bg-darkSecondary/10 backdrop-blur-md">
                <div className="w-10 h-10 rounded-xl bg-darkSecondary border border-primaryAccent/20 flex items-center justify-center text-primaryAccent shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="text-[10px] text-textSecondary/80 font-bold uppercase tracking-widest">Business Hours</p>
                  <p className="text-xs text-white font-medium mt-1 leading-relaxed">
                    {contactDetails.businessHours}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Glass Form */}
            <div className="lg:col-span-6">
              <h3 className="text-lg font-bold text-white tracking-wide mb-4 text-left">Send Detailed Inquiry</h3>
              
              <form 
                onSubmit={handleFormSubmit}
                className="glass-panel border border-primaryAccent/20 rounded-[24px] p-6 sm:p-8 flex flex-col gap-4 text-left shadow-glow-cyan h-fit bg-darkBg/60"
              >
                {errorMsg && (
                  <div className="bg-red-950/40 border border-red-500/50 rounded-xl p-3 text-red-300 text-xs flex items-center gap-2">
                    <AlertCircle size={16} />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {successMsg && (
                  <div className="bg-primaryAccent/10 border border-primaryAccent/50 rounded-xl p-3 text-primaryAccent text-xs flex items-center gap-2 animate-pulse">
                    <Check size={16} />
                    <span>{successMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-textSecondary uppercase tracking-wider">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-darkSecondary/50 border border-white/10 hover:border-primaryAccent/30 focus:border-primaryAccent focus:shadow-glow-cyan rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-textSecondary uppercase tracking-wider">WhatsApp Phone *</label>
                    <div className="flex gap-2">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="bg-darkSecondary/50 border border-white/10 hover:border-primaryAccent/30 focus:border-primaryAccent focus:shadow-glow-cyan rounded-xl px-2.5 py-3 text-sm text-white focus:outline-none transition-all cursor-pointer font-semibold w-[90px]"
                      >
                        <option value="+91" className="bg-neutral-900 text-white font-sans">+91 (IN)</option>
                        <option value="+1" className="bg-neutral-900 text-white font-sans">+1 (US)</option>
                        <option value="+44" className="bg-neutral-900 text-white font-sans">+44 (UK)</option>
                        <option value="+971" className="bg-neutral-900 text-white font-sans">+971 (AE)</option>
                        <option value="+61" className="bg-neutral-900 text-white font-sans">+61 (AU)</option>
                        <option value="+966" className="bg-neutral-900 text-white font-sans">+966 (SA)</option>
                      </select>
                      <input
                        type="tel"
                        required
                        placeholder="10-digit number"
                        value={phone}
                        onChange={handlePhoneChange}
                        className="flex-1 bg-darkSecondary/50 border border-white/10 hover:border-primaryAccent/30 focus:border-primaryAccent focus:shadow-glow-cyan rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-textSecondary uppercase tracking-wider">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-darkSecondary/50 border border-white/10 hover:border-primaryAccent/30 focus:border-primaryAccent focus:shadow-glow-cyan rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-textSecondary uppercase tracking-wider">Service Required</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="bg-darkSecondary/50 border border-white/10 hover:border-primaryAccent/30 focus:border-primaryAccent focus:shadow-glow-cyan rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all cursor-pointer font-medium"
                    >
                      {servicesList.map((s, idx) => (
                        <option key={idx} value={s} className="bg-darkSecondary text-white">{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-textSecondary uppercase tracking-wider">Additional Instructions</label>
                  <textarea
                    placeholder="Explain what edits you need, formats required, deadlines, etc."
                    rows="4"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="bg-darkSecondary/50 border border-white/10 hover:border-primaryAccent/30 focus:border-primaryAccent focus:shadow-glow-cyan rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all resize-none"
                  />
                </div>

                <div className="flex flex-col gap-2 mt-1">
                  <label className="text-xs font-semibold text-textSecondary uppercase tracking-wider">Attach Photo (Optional)</label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex items-center justify-center gap-2 bg-darkSecondary hover:bg-darkSecondary/80 border border-white/10 hover:border-primaryAccent/30 rounded-xl px-4 py-2.5 text-xs font-bold tracking-wider uppercase transition-all"
                    >
                      <Upload size={13} />
                      Choose File
                    </button>
                    <span className="text-xs text-textSecondary truncate max-w-[200px]">
                      {imageFile ? imageFile.name : "No file attached (Max 2MB)"}
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </div>

                  {uploading && (
                    <p className="text-[10px] text-primaryAccent animate-pulse">Compressing attachment...</p>
                  )}

                  {compressedBase64 && (
                    <div className="w-16 h-16 rounded-lg overflow-hidden border border-primaryAccent/40 mt-1">
                      <img src={compressedBase64} alt="Upload thumbnail" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                  <button
                    type="submit"
                    disabled={uploading}
                    className="flex items-center justify-center gap-2.5 bg-gradient-to-r from-primaryAccent to-glowAccent text-darkBg font-black py-4 rounded-full text-xs tracking-wider uppercase shadow-glow-cyan hover:-translate-y-0.5 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Send size={14} />
                    Send Inquiry
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => onOpenOrder("General Inquiry")}
                    className="flex items-center justify-center gap-2.5 border border-primaryAccent/30 hover:border-primaryAccent bg-primaryAccent/5 text-primaryAccent font-bold py-4 rounded-full text-xs tracking-wider uppercase hover:shadow-[0_0_15px_rgba(255,106,0,0.15)] hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <PhoneCall size={14} />
                    WhatsApp Now
                  </button>
                </div>

              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Accordion FAQ section */}
      <FAQSection faqs={faqs} />
    </div>
  );
}
