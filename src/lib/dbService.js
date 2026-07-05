import { supabase, isSupabaseConfigured } from './supabaseClient';
import { 
  initialServices, initialPortfolio, initialPricing, 
  initialTestimonials 
} from '../data/initialData';

// Fetch Portfolio Items
export async function getPortfolioItems() {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('portfolio')
        .select('*')
        .order('id', { ascending: false });
        
      if (!error && data && data.length > 0) {
        return data;
      }
      console.warn("Supabase portfolio read returned empty or errored, falling back to local.", error);
    } catch (e) {
      console.warn("Supabase query error.", e);
    }
  }

  // Fallback
  const saved = localStorage.getItem('editverse_portfolio');
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem('editverse_portfolio', JSON.stringify(initialPortfolio));
  return initialPortfolio;
}

// Save New Portfolio Item
export async function addPortfolioItem(item) {
  const newItem = {
    ...item,
    id: item.id || Date.now()
  };

  if (isSupabaseConfigured) {
    try {
      const { error } = await supabase
        .from('portfolio')
        .insert([newItem]);
      if (!error) return newItem;
      console.warn("Failed to insert portfolio item in Supabase, falling back to local.", error);
    } catch (e) {
      console.warn("Supabase insertion error.", e);
    }
  }

  // Fallback
  const saved = localStorage.getItem('editverse_portfolio');
  const items = saved ? JSON.parse(saved) : [...initialPortfolio];
  items.unshift(newItem);
  localStorage.setItem('editverse_portfolio', JSON.stringify(items));
  return newItem;
}

// Delete Portfolio Item
export async function deletePortfolioItem(id) {
  if (isSupabaseConfigured) {
    try {
      const { error } = await supabase
        .from('portfolio')
        .delete()
        .eq('id', id);
      if (!error) return true;
      console.warn("Failed to delete portfolio item from Supabase, falling back to local.", error);
    } catch (e) {
      console.warn("Supabase deletion error.", e);
    }
  }

  // Fallback
  const saved = localStorage.getItem('editverse_portfolio');
  if (saved) {
    const items = JSON.parse(saved).filter(item => item.id !== id);
    localStorage.setItem('editverse_portfolio', JSON.stringify(items));
  }
  return true;
}

// Fetch Services List
export async function getServices() {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*');
        
      if (!error && data && data.length > 0) {
        return data;
      }
    } catch (e) {
      console.warn("Supabase services query error, falling back to local.", e);
    }
  }

  const saved = localStorage.getItem('editverse_services');
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem('editverse_services', JSON.stringify(initialServices));
  return initialServices;
}

// Fetch Pricing packages
export async function getPricingPackages() {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('pricing_packages')
        .select('*')
        .order('id', { ascending: true });
        
      if (!error && data && data.length > 0) {
        return data;
      }
    } catch (e) {
      console.warn("Supabase pricing query error, falling back to local.", e);
    }
  }

  const saved = localStorage.getItem('editverse_pricing');
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem('editverse_pricing', JSON.stringify(initialPricing));
  return initialPricing;
}

// Fetch Testimonials
export async function getTestimonials() {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*');
        
      if (!error && data && data.length > 0) {
        return data;
      }
    } catch (e) {
      console.warn("Supabase testimonials query error, falling back to local.", e);
    }
  }

  const saved = localStorage.getItem('editverse_testimonials');
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem('editverse_testimonials', JSON.stringify(initialTestimonials));
  return initialTestimonials;
}

// Save Customer Inquiry / Booking Lead
export async function saveBookingLead(lead) {
  const newLead = {
    ...lead,
    id: lead.id || Date.now()
  };

  if (isSupabaseConfigured) {
    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert([newLead]);
      if (!error) return newLead;
      console.warn("Failed to write contact lead to Supabase, falling back to local.", error);
    } catch (e) {
      console.warn("Supabase insert lead error.", e);
    }
  }

  // Fallback
  const saved = localStorage.getItem('editverse_bookings');
  const bookings = saved ? JSON.parse(saved) : [];
  bookings.unshift(newLead);
  localStorage.setItem('editverse_bookings', JSON.stringify(bookings));
  return newLead;
}

// Fetch Booking Leads for Admin
export async function getBookingLeads() {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('contact_submissions')
        .select('*')
        .order('id', { ascending: false });
      if (!error && data) {
        return data;
      }
    } catch (e) {
      console.warn("Supabase bookings list fetch error, falling back to local.", e);
    }
  }

  const saved = localStorage.getItem('editverse_bookings');
  return saved ? JSON.parse(saved) : [];
}
