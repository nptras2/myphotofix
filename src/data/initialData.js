// Clean initial website datasets for production initialization
// The administrator will populate the live database via the CMS panel.

export const initialServices = [];

export const initialPortfolio = [];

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

export const initialTestimonials = [];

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
  emailAddress: "studio@myphotofix.in",
  businessHours: "9:00 AM - 10:00 PM (IST), Monday - Sunday",
  officeLocation: "Digital Studio, Bengaluru, Karnataka, India"
};
