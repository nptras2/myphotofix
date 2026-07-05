// Initial website configuration and content datasets
// These will be loaded into state and synced with localStorage for dynamic admin management.

export const initialServices = [
  {
    id: "background-remove",
    title: "Background Removal",
    description: "Remove backgrounds, isolate subjects, and output transparent PNG files or clean studio portraits.",
    icon: "Scissors",
    details: "High-precision background editing for personal portraits, e-commerce products, or creative compositions. Using manual pixel-perfect mask tools, we ensure the subject looks naturally isolated or integrated into clean environments without jagged edges.",
    bullets: [
      "Remove backgrounds and output transparent PNG files",
      "Studio grade product isolation for e-commerce listings",
      "Isolate complex details like hair, fur, or glass transparency"
    ],
    pricing: "₹99 per task",
    beforeAfter: [
      {
        before: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop&blur=30",
        after: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
        label: "Product Isolation"
      }
    ],
    faqs: [
      { q: "What format do I receive my images in?", a: "By default, we provide high-resolution transparent PNG and JPEG files." },
      { q: "Can you edit complex backgrounds with hair?", a: "Yes, we specialize in high-detail mask extraction, including curly hair, fur, and transparent objects." }
    ]
  },
  {
    id: "photo-restoration",
    title: "Photo Restoration",
    description: "Repair scratches, tears, water stains, and restore old or damaged historical photographs.",
    icon: "History",
    details: "Preserve your precious family memories. We digitally reconstruct damaged, faded, or torn historical photographs, removing dust, cracks, scratches, and restoring faded details to bring back the original quality.",
    bullets: [
      "Scratch, tear, and dust particle removal",
      "Contrast, exposure, and color fade recovery",
      "Colorization of classic black and white photographs",
      "Facial features reconstruction for blurry faces"
    ],
    pricing: "₹99 per task",
    beforeAfter: [
      {
        before: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
        after: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
        label: "Vintage Restoration"
      }
    ],
    faqs: [
      { q: "How bad can the damage be for a photo to be restorable?", a: "Even heavily damaged photos with missing parts can often be reconstructed. We use advanced digital painting techniques and references to restore missing sections." },
      { q: "Will the resolution be suitable for printing?", a: "Yes. All restored files are enhanced and upscaled so they are ready for high-quality archival prints." }
    ]
  },
  {
    id: "family-edit",
    title: "Family Photo Editing",
    description: "Add missing family members to group photos, merge multiple photos, or create memorial edits.",
    icon: "Users",
    details: "Bring everyone together in one picture. We seamlessly merge people from separate photos into a single group shot with correct scales, shadows, and perspective, or create respectful memorial frames for loved ones.",
    bullets: [
      "Adding a missing person to an existing family photo",
      "Merging multiple portraits into a unified group picture",
      "Respectful memorial tribute photo designs",
      "Background cleaning and relative spacing adjustment"
    ],
    pricing: "₹99 per task",
    beforeAfter: [
      {
        before: "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?q=80&w=600&auto=format&fit=crop",
        after: "https://images.unsplash.com/photo-1581579438747-1dc8d1e0ca96?q=80&w=600&auto=format&fit=crop",
        label: "Composite Family Photo"
      }
    ],
    faqs: [
      { q: "What photos work best for adding someone?", a: "Photos taken at similar eye levels and in similar lighting conditions look most natural when merged." }
    ]
  },
  {
    id: "object-remove",
    title: "Object Removal",
    description: "Erase distracting background elements, photobombers, trash, or unwanted objects.",
    icon: "Eraser",
    details: "Clean up your images by removing unwanted clutter, power lines, photobombers, or specs. Our designers manually rebuild the background textures for a seamless result.",
    bullets: [
      "Removing tourists and photobombers from landscape snaps",
      "Erasing power lines, trash cans, and distracting signs",
      "Seamless texture reconstruction using advanced cloning techniques"
    ],
    pricing: "₹99 per task",
    beforeAfter: [
      {
        before: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop&blur=20",
        after: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop",
        label: "Object Cleanup"
      }
    ],
    faqs: [
      { q: "Does the output look realistic?", a: "Absolutely. We manually patch the texture using nearby references so the transition is completely invisible." }
    ]
  },
  {
    id: "passport-photos",
    title: "Passport Photos",
    description: "Get digital visa and passport size photos matching official country specifications.",
    icon: "UserCheck",
    details: "Fast and professional visa/passport crop files. Send us any phone selfie, and we will clean up the face, apply the exact background color, fix clothing to formals if needed, and crop it to your country's official dimensions.",
    bullets: [
      "Visa/Passport crop for India, USA, Schengen, Canada, etc.",
      "Background replacement (Pure White, Light Blue, Grey)",
      "Digital print sheets ready to print on 4x6 paper",
      "Face leveling and slight glare/blemish cleaning"
    ],
    pricing: "₹99 per task",
    beforeAfter: [
      {
        before: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
        after: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
        label: "Passport Alignment"
      }
    ],
    faqs: [
      { q: "Do you guarantee embassy acceptance?", a: "Yes, we guarantee acceptance. If there is ever an issue with embassy specifications, we will edit it again free of charge." }
    ]
  },
  {
    id: "resume-design",
    title: "Resume Design",
    description: "Professional ATS-friendly CV and resume templates designed to impress recruiters.",
    icon: "FileText",
    details: "Get modern, clean, and highly readable resumes. We format layouts, standardize professional typography, and structure content to ensure it is fully ATS-friendly and visually appealing.",
    bullets: [
      "Clean layouts, consistent margins, and section breaks",
      "Standardized professional typography and fonts",
      "ATS-optimized structures for job application boards",
      "Source vector files and print-ready PDF formats"
    ],
    pricing: "₹99 per task",
    beforeAfter: [
      {
        before: "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=600&auto=format&fit=crop",
        after: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=600&auto=format&fit=crop",
        label: "Resume Styling"
      }
    ],
    faqs: [
      { q: "Do you write the resume content?", a: "No. We solely provide formatting, typesetting, layout adjustments, and document structure designs." }
    ]
  },
  {
    id: "product-ads",
    title: "Product Advertisement Design",
    description: "Stunning product poster designs, social media flyers, and marketing graphics.",
    icon: "ShoppingBag",
    details: "High-impact advertisements that drive sales. We combine product cutouts with clean premium studio backgrounds, text layouts, and lighting enhancements to make products look high-end and attractive.",
    bullets: [
      "Dynamic background compositions matching the product",
      "Cinematic lighting and realistic floor shadows",
      "Bold, readable marketing typography layouts",
      "Optimized formats for ads or banners"
    ],
    pricing: "₹99 per task",
    beforeAfter: [
      {
        before: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop&blur=20",
        after: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
        label: "Product Promo Edit"
      }
    ],
    faqs: [
      { q: "Do I need to send professional photographs of my product?", a: "Not necessarily. Clean shots from a modern smartphone camera in decent lighting can be transformed into high-quality ads." }
    ]
  },
  {
    id: "social-media-design",
    title: "Social Media Design",
    description: "Stunning Instagram post templates, Reels covers, banners, and thumbnails.",
    icon: "Share2",
    details: "Dominate your social media platforms. We design high-engagement Instagram grids, YouTube channel banners, Reels cover frames, and Facebook ad visuals with unified branding guidelines.",
    bullets: [
      "Consistent template designs matching your brand",
      "Fitted sizes for Instagram, TikTok, Facebook, and LinkedIn",
      "Clean modern layouts and aesthetic grids",
      "Fully editable source templates (optional)"
    ],
    pricing: "₹99 per task",
    beforeAfter: [
      {
        before: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=600&auto=format&fit=crop",
        after: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
        label: "Grid Layout Design"
      }
    ],
    faqs: [
      { q: "Can you build a week's worth of content?", a: "Yes, we offer bulk packages to manage your entire graphic catalog for social posts." }
    ]
  },
  {
    id: "image-enhancement",
    title: "Image Enhancement",
    description: "Upscale resolutions, fix blurriness, sharpen details, and output high-definition files.",
    icon: "Maximize2",
    details: "Transform low-resolution photos into HD prints. We apply pixel sub-sampling, advanced de-noising filters, and intelligent sharpening to fix motion blur and camera noise.",
    bullets: [
      "Up to 4x or 8x high-definition upscaling",
      "Remove sensor noise, film grain, and motion blur",
      "Details recovery in eyes, hair, and clothing fabrics",
      "Polishing exposure and dynamic range details"
    ],
    pricing: "₹99 per task",
    beforeAfter: [
      {
        before: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop&blur=15",
        after: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
        label: "Detail Sharpening"
      }
    ],
    faqs: [
      { q: "Can a completely pixelated picture be made perfect?", a: "While we can recover significant detail, extremely blurry or tiny thumbnail files may not become fully sharp." }
    ]
  },
  {
    id: "photo-retouching",
    title: "Photo Retouching",
    description: "Professional high-end skin retouching, color grading, and shape/lighting corrections.",
    icon: "Sparkles",
    details: "High-end beauty and portrait retouching. We adjust skin textures naturally while preserving pores, perform advanced digital makeup, color grade, and tweak lighting to match magazine-cover quality.",
    bullets: [
      "Frequency separation skin retouching (natural pores preserved)",
      "Blemish, scar, and wrinkle removal",
      "Teeth whitening and eye brightening",
      "Professional color grading and dodge & burn effects"
    ],
    pricing: "₹99 per task",
    beforeAfter: [
      {
        before: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop&blur=8",
        after: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop",
        label: "Portrait Retouching"
      }
    ],
    faqs: [
      { q: "Will the skin look fake or plastic?", a: "Never. We use professional dodge & burn and frequency separation methods which retain the natural skin texture and skin pores." }
    ]
  }
];

export const initialPortfolio = [
  {
    id: 1,
    title: "Cyberpunk Studio Headshot",
    category: "background-replace",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
    beforeImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
    date: "2026-06-15"
  },
  {
    id: 2,
    title: "E-Commerce Shoe Transparent Cutout",
    category: "background-remove",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
    beforeImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop&blur=50",
    afterImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
    date: "2026-06-18"
  },
  {
    id: 3,
    title: "Grandfather Black & White Colorization",
    category: "old-photo-restore",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    beforeImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop&sat=-100",
    afterImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    date: "2026-06-20"
  },
  {
    id: 4,
    title: "Object Removal - Clean Beach Landscape",
    category: "object-remove",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop",
    beforeImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop&text=UnwantedPeople",
    afterImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop",
    date: "2026-06-22"
  },
  {
    id: 5,
    title: "Memorial Family Composite Edit",
    category: "family-edit",
    image: "https://images.unsplash.com/photo-1581579438747-1dc8d1e0ca96?q=80&w=600&auto=format&fit=crop",
    beforeImage: "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?q=80&w=600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1581579438747-1dc8d1e0ca96?q=80&w=600&auto=format&fit=crop",
    date: "2026-06-24"
  },
  {
    id: 6,
    title: "Corporate Suit Clothing Swap",
    category: "clothing-change",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop",
    beforeImage: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop",
    date: "2026-06-25"
  },
  {
    id: 7,
    title: "US Visa Size Digital Crop",
    category: "passport-photos",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop",
    beforeImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop",
    date: "2026-06-26"
  },
  {
    id: 8,
    title: "Tech Lead ATS-Optimized Resume Layout",
    category: "resume-design",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=600&auto=format&fit=crop",
    beforeImage: "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=600&auto=format&fit=crop",
    date: "2026-06-27"
  },
  {
    id: 9,
    title: "Corporate PDF Formatting & Type Layout",
    category: "document-editing",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=600&auto=format&fit=crop",
    beforeImage: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?q=80&w=600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=600&auto=format&fit=crop",
    date: "2026-06-28"
  },
  {
    id: 10,
    title: "Neon Cyberpunk Energy Drink Ad Concept",
    category: "product-ads",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
    beforeImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop&blur=40",
    afterImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
    date: "2026-06-29"
  },
  {
    id: 11,
    title: "Faming YouTube Highlight Cover",
    category: "social-media-designs",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
    beforeImage: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=600&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
    date: "2026-06-30"
  }
];

export const initialPricing = [
  {
    id: 1,
    name: "Flat Rate Offer",
    price: "₹99",
    tagline: "Simple flat rate for any single task",
    features: [
      "One high-precision photo edit",
      "One subject background removal (transparent PNG)",
      "One official passport/ID photo sheet",
      "One ATS-friendly resume layout design",
      "One page of document formatting/typing",
      "One premium social media banner/post",
      "Express 24-hour digital delivery",
      "Unlimited revisions via direct WhatsApp"
    ],
    whatsappLink: "Flat Rate Offer"
  }
];

export const initialTestimonials = [
  {
    name: "Aarav Sharma",
    location: "Mumbai, India",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    text: "EditVerse Studio restored a water-damaged portrait of my grandparents from 1950. The result was absolutely stunning; they colorized it with extreme precision. Incredible talent!"
  },
  {
    name: "Sarah Jenkins",
    location: "Toronto, Canada",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    text: "I needed a LinkedIn profile picture change. They replaced my casual beach background with a realistic corporate office background and put a perfect suit on me. Worth every penny!"
  },
  {
    name: "Rohan Das",
    location: "Bangalore, India",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
    text: "Their document formatting and typing service saved our project report. The layout structure was organized and ATS-friendly. Highly professional delivery!"
  },
  {
    name: "Liam O'Connor",
    location: "Dublin, Ireland",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150&auto=format&fit=crop",
    text: "Fantastic YouTube thumbnail designs. The quality and contrast increase click-through rate almost immediately. Highly recommend their service!"
  }
];

export const initialFaq = [
  {
    q: "How long does delivery take?",
    a: "Standard delivery is typically under 24 hours. Most simple background removals and passport edits are delivered within a few hours. More complex photo restorations may take up to 48 hours depending on the level of detail."
  },
  {
    q: "How do I place an order?",
    a: "Clicking 'Order Now' or 'WhatsApp Now' anywhere on the site will open our Quick Order form. Select the service, upload your image files, type in your specifications, and click 'Send via WhatsApp'. It will generate a chat directly with our design team."
  },
  {
    q: "How many revisions are included?",
    a: "We offer unlimited revisions. We will work with you until you are 100% satisfied with the preview of your edited file."
  },
  {
    q: "How do I send photos?",
    a: "You can upload them directly through our popup form (compressed client-side for ease), or send high-resolution files (as documents) directly in our WhatsApp chat after clicking the booking link."
  },
  {
    q: "What payment methods are accepted?",
    a: "We accept UPI (Google Pay, PhonePe, Paytm), bank transfers, and PayPal for international clients. Payment details are sent upon order requirements confirmation via WhatsApp."
  }
];

export const contactDetails = {
  whatsappNumber: "919100920018",
  whatsappFormatted: "+91 91009 20018",
  emailAddress: "studio@editverse.in",
  businessHours: "9:00 AM - 10:00 PM (IST), Monday - Sunday",
  officeLocation: "Digital Studio, Bengaluru, Karnataka, India"
};
