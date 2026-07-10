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
        // Cache the freshly loaded Supabase data
        localStorage.setItem('myphotofix_portfolio_cache', JSON.stringify(data));
        return data;
      }
      console.warn("Supabase portfolio read returned empty or errored, falling back to local.", error);
    } catch (e) {
      console.warn("Supabase query error.", e);
    }
  }

  // Fallback - Try Cache first, then try the local fallback item list
  const cached = localStorage.getItem('myphotofix_portfolio_cache');
  if (cached) {
    return JSON.parse(cached);
  }
  const saved = localStorage.getItem('myphotofix_portfolio');
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem('myphotofix_portfolio', JSON.stringify(initialPortfolio));
  return initialPortfolio;
}

// Save New Portfolio Item
export async function addPortfolioItem(item) {
  const newItem = {
    ...item,
    id: item.id || Date.now()
  };

  if (isSupabaseConfigured) {
    const { error } = await supabase
      .from('portfolio')
      .insert([newItem]);
    if (error) {
      throw new Error(`Supabase Error: ${error.message} (Code: ${error.code})`);
    }
    // Update local cache if available
    const cached = localStorage.getItem('myphotofix_portfolio_cache');
    const items = cached ? JSON.parse(cached) : [];
    items.unshift(newItem);
    localStorage.setItem('myphotofix_portfolio_cache', JSON.stringify(items));
    return newItem;
  }

  // Fallback
  const saved = localStorage.getItem('myphotofix_portfolio');
  const items = saved ? JSON.parse(saved) : [...initialPortfolio];
  items.unshift(newItem);
  localStorage.setItem('myphotofix_portfolio', JSON.stringify(items));
  return newItem;
}

// Delete Portfolio Item
export async function deletePortfolioItem(id) {
  if (isSupabaseConfigured) {
    const { error } = await supabase
      .from('portfolio')
      .delete()
      .eq('id', id);
    if (error) {
      throw new Error(`Supabase Error: ${error.message} (Code: ${error.code})`);
    }
    // Update local cache
    const cached = localStorage.getItem('myphotofix_portfolio_cache');
    if (cached) {
      const items = JSON.parse(cached).filter(item => item.id !== id);
      localStorage.setItem('myphotofix_portfolio_cache', JSON.stringify(items));
    }
    return true;
  }

  // Fallback
  const saved = localStorage.getItem('myphotofix_portfolio');
  if (saved) {
    const items = JSON.parse(saved).filter(item => item.id !== id);
    localStorage.setItem('myphotofix_portfolio', JSON.stringify(items));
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
        // Cache the freshly loaded Supabase services list
        localStorage.setItem('myphotofix_services_cache', JSON.stringify(data));
        return data;
      }
    } catch (e) {
      console.warn("Supabase services query error, falling back to local.", e);
    }
  }

  // Fallback - Try Cache first, then try the local fallback item list
  const cached = localStorage.getItem('myphotofix_services_cache');
  if (cached) {
    return JSON.parse(cached);
  }
  const saved = localStorage.getItem('myphotofix_services');
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem('myphotofix_services', JSON.stringify(initialServices));
  return initialServices;
}

// Add New Service
export async function addService(service) {
  const newService = {
    ...service,
    id: service.id || service.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  };

  if (isSupabaseConfigured) {
    const { error } = await supabase
      .from('services')
      .insert([newService]);
    if (error) {
      throw new Error(`Supabase Error: ${error.message} (Code: ${error.code})`);
    }
    // Update local cache
    const cached = localStorage.getItem('myphotofix_services_cache');
    const items = cached ? JSON.parse(cached) : [];
    items.push(newService);
    localStorage.setItem('myphotofix_services_cache', JSON.stringify(items));
    return newService;
  }

  // Fallback
  const saved = localStorage.getItem('myphotofix_services');
  const items = saved ? JSON.parse(saved) : [...initialServices];
  items.push(newService);
  localStorage.setItem('myphotofix_services', JSON.stringify(items));
  return newService;
}

// Update Existing Service
export async function updateService(service) {
  if (isSupabaseConfigured) {
    const { error } = await supabase
      .from('services')
      .update(service)
      .eq('id', service.id);
    if (error) {
      throw new Error(`Supabase Error: ${error.message} (Code: ${error.code})`);
    }
    // Update local cache
    const cached = localStorage.getItem('myphotofix_services_cache');
    if (cached) {
      const items = JSON.parse(cached).map(item => item.id === service.id ? service : item);
      localStorage.setItem('myphotofix_services_cache', JSON.stringify(items));
    }
    return service;
  }

  // Fallback
  const saved = localStorage.getItem('myphotofix_services');
  if (saved) {
    const items = JSON.parse(saved).map(item => item.id === service.id ? service : item);
    localStorage.setItem('myphotofix_services', JSON.stringify(items));
  }
  return service;
}

// Delete Service
export async function deleteService(id) {
  if (isSupabaseConfigured) {
    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', id);
    if (error) {
      throw new Error(`Supabase Error: ${error.message} (Code: ${error.code})`);
    }
    // Update local cache
    const cached = localStorage.getItem('myphotofix_services_cache');
    if (cached) {
      const items = JSON.parse(cached).filter(item => item.id !== id);
      localStorage.setItem('myphotofix_services_cache', JSON.stringify(items));
    }
    return true;
  }

  // Fallback
  const saved = localStorage.getItem('myphotofix_services');
  if (saved) {
    const items = JSON.parse(saved).filter(item => item.id !== id);
    localStorage.setItem('myphotofix_services', JSON.stringify(items));
  }
  return true;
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
        // Cache the pricing packages
        localStorage.setItem('myphotofix_pricing_cache', JSON.stringify(data));
        return data;
      }
    } catch (e) {
      console.warn("Supabase pricing query error, falling back to local.", e);
    }
  }

  // Fallback
  const cached = localStorage.getItem('myphotofix_pricing_cache');
  if (cached) {
    return JSON.parse(cached);
  }
  const saved = localStorage.getItem('myphotofix_pricing');
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem('myphotofix_pricing', JSON.stringify(initialPricing));
  return initialPricing;
}

// Fetch Testimonials list
export async function getTestimonials() {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('id', { ascending: true });
        
      if (!error && data && data.length > 0) {
        // Cache the testimonials
        localStorage.setItem('myphotofix_testimonials_cache', JSON.stringify(data));
        return data;
      }
    } catch (e) {
      console.warn("Supabase testimonials query error, falling back to local.", e);
    }
  }

  // Fallback
  const cached = localStorage.getItem('myphotofix_testimonials_cache');
  if (cached) {
    return JSON.parse(cached);
  }
  const saved = localStorage.getItem('myphotofix_testimonials');
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem('myphotofix_testimonials', JSON.stringify(initialTestimonials));
  return initialTestimonials;
}

// Create Contact Submission Lead
export async function createBookingLead(lead) {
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
  const saved = localStorage.getItem('myphotofix_bookings');
  const bookings = saved ? JSON.parse(saved) : [];
  bookings.unshift(newLead);
  localStorage.setItem('myphotofix_bookings', JSON.stringify(bookings));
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

  const saved = localStorage.getItem('myphotofix_bookings');
  return saved ? JSON.parse(saved) : [];
}
