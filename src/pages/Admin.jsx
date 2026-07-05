import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Lock, Eye, EyeOff, LogOut, FileText, Briefcase, 
  Plus, Trash2, Upload, Check, AlertCircle 
} from 'lucide-react';
import { addPortfolioItem, deletePortfolioItem, getBookingLeads } from '../lib/dbService';

export default function AdminPanel({ 
  portfolioItems = [], setPortfolioItems, 
  services = [], setServices, 
  pricingPackages = [], setPricingPackages, 
  testimonials = [], setTestimonials 
}) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Active Tab
  const [activeTab, setActiveTab] = useState('inquiries');

  // Bookings state
  const [bookings, setBookings] = useState([]);

  // Form states for new portfolio project
  const [projTitle, setProjTitle] = useState('');
  const [projCategory, setProjCategory] = useState('background-replace');
  const [projDate, setProjDate] = useState(new Date().toISOString().split('T')[0]);
  const [projImageSource, setProjImageSource] = useState('file'); // 'file' or 'url'
  const [projImageUrl, setProjImageUrl] = useState('');
  const [projImageBase64, setProjImageBase64] = useState('');
  const [projHasBeforeAfter, setProjHasBeforeAfter] = useState(false);
  const [projBeforeUrl, setProjBeforeUrl] = useState('');
  const [projBeforeBase64, setProjBeforeBase64] = useState('');
  const [projAfterUrl, setProjAfterUrl] = useState('');
  const [projAfterBase64, setProjAfterBase64] = useState('');
  
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');
  const [compressing, setCompressing] = useState(false);

  // Refs for file uploads
  const mainFileRef = useRef(null);
  const beforeFileRef = useRef(null);
  const afterFileRef = useRef(null);

  const navigate = useNavigate();

  // Load bookings and login status on mount
  useEffect(() => {
    const savedLogin = sessionStorage.getItem('editverse_admin_login');
    if (savedLogin === 'true') {
      setIsLoggedIn(true);
    }

    async function loadBookings() {
      const list = await getBookingLeads();
      setBookings(list);
    }
    loadBookings();
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'editverse2026') {
      setIsLoggedIn(true);
      setLoginError('');
      sessionStorage.setItem('editverse_admin_login', 'true');
    } else {
      setLoginError('Invalid username or password.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('editverse_admin_login');
    navigate('/');
  };

  // Canvas Image Compression Routine
  const compressFile = (file, setter) => {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setUploadError("Image file size exceeds 2MB.");
      return;
    }
    setUploadError('');
    setCompressing(true);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 400; // Small size for local storage efficiency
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

        const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
        setter(dataUrl);
        setCompressing(false);
      };
    };
  };

  // Inquiries management: Update status
  const handleUpdateStatus = async (bookingId, newStatus) => {
    const updated = bookings.map(b => b.id === bookingId ? { ...b, status: newStatus } : b);
    setBookings(updated);
    localStorage.setItem('editverse_bookings', JSON.stringify(updated));

    const { isSupabaseConfigured, supabase } = await import('../lib/supabaseClient');
    if (isSupabaseConfigured) {
      await supabase
        .from('contact_submissions')
        .update({ status: newStatus })
        .eq('id', bookingId);
    }
  };

  // Inquiries management: Delete
  const handleDeleteBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to delete this booking inquiry?")) return;
    const updated = bookings.filter(b => b.id !== bookingId);
    setBookings(updated);
    localStorage.setItem('editverse_bookings', JSON.stringify(updated));

    const { isSupabaseConfigured, supabase } = await import('../lib/supabaseClient');
    if (isSupabaseConfigured) {
      await supabase
        .from('contact_submissions')
        .delete()
        .eq('id', bookingId);
    }
  };

  // Portfolio management: Add project
  const handleAddProject = (e) => {
    e.preventDefault();
    if (!projTitle.trim()) {
      setUploadError("Project title is required.");
      return;
    }

    // Determine final image paths
    const finalImage = projImageSource === 'url' ? projImageUrl : projImageBase64;
    const finalBefore = projHasBeforeAfter ? (projImageSource === 'url' ? projBeforeUrl : projBeforeBase64) : null;
    const finalAfter = projHasBeforeAfter ? (projImageSource === 'url' ? projAfterUrl : projAfterBase64) : null;

    if (!finalImage) {
      setUploadError("Please provide a project image (via upload or URL).");
      return;
    }

    const newProject = {
      title: projTitle,
      category: projCategory,
      image: finalImage,
      beforeImage: finalBefore,
      afterImage: finalAfter,
      date: projDate
    };

    async function saveProject() {
      try {
        const saved = await addPortfolioItem(newProject);
        setPortfolioItems([saved, ...portfolioItems]);
        setUploadSuccess("Project successfully added!");
        setUploadError('');
      } catch (err) {
        setUploadError("Failed to add project.");
      }
    }
    saveProject();

    // Clear form
    setProjTitle('');
    setProjImageUrl('');
    setProjImageBase64('');
    setProjBeforeUrl('');
    setProjBeforeBase64('');
    setProjAfterUrl('');
    setProjAfterBase64('');
    setProjHasBeforeAfter(false);

    setTimeout(() => setUploadSuccess(''), 2000);
  };

  // Portfolio management: Delete project
  const handleDeleteProject = async (projId) => {
    if (!window.confirm("Delete this portfolio project?")) return;
    await deletePortfolioItem(projId);
    setPortfolioItems(portfolioItems.filter(p => p.id !== projId));
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-darkBg text-white px-4 font-sans relative">
        <div className="absolute w-[400px] h-[400px] bg-primaryAccent/5 rounded-full blur-[100px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel w-full max-w-md rounded-[24px] p-8 border border-primaryAccent/20 shadow-glow-cyan flex flex-col gap-6"
        >
          <div className="text-center flex flex-col items-center">
            <span className="w-12 h-12 rounded-[20px] border border-primaryAccent/30 flex items-center justify-center text-primaryAccent mb-4 shadow-[0_0_12px_rgba(255,106,0,0.2)]">
              <Lock size={20} />
            </span>
            <h2 className="text-2xl font-black tracking-wide">Admin Portal</h2>
            <p className="text-xs text-textSecondary/80 mt-1 uppercase tracking-widest font-mono">Secure Access Only</p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            {loginError && (
              <div className="bg-red-950/40 border border-red-500/50 rounded-xl p-3 text-red-300 text-xs flex items-center gap-2">
                <AlertCircle size={15} />
                <span>{loginError}</span>
              </div>
            )}

            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Username</label>
              <input
                type="text"
                required
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-darkSecondary/50 border border-white/10 focus:border-primaryAccent focus:shadow-glow-cyan rounded-xl px-4 py-3 text-sm focus:outline-none transition-all text-white"
              />
            </div>

            <div className="flex flex-col gap-1.5 text-left relative">
              <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-darkSecondary/50 border border-white/10 focus:border-primaryAccent focus:shadow-glow-cyan rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none transition-all text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 bottom-3.5 text-textSecondary hover:text-white"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-primaryAccent to-glowAccent text-darkBg font-black rounded-xl text-xs uppercase tracking-widest shadow-glow-cyan hover:scale-[1.01] active:scale-[0.99] transition-transform cursor-pointer mt-2"
            >
              Authenticate
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-16 bg-darkBg text-white px-4 sm:px-6 lg:px-8 font-sans text-left relative">
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[300px] bg-primaryAccent/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 pb-6 border-b border-white/10">
          <div>
            <h1 className="text-3xl font-black tracking-wide text-white flex items-center gap-2">
              Studio Dashboard
            </h1>
            <p className="text-xs text-primaryAccent font-semibold tracking-widest uppercase mt-1">Management Hub</p>
          </div>
          
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 border border-red-500/20 hover:border-red-500 hover:bg-red-500/5 text-red-400 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all w-fit"
          >
            <LogOut size={14} />
            Logout Session
          </button>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap gap-2.5">
          {[
            { id: 'inquiries', name: 'Inquiries & Leads', icon: <FileText size={14} /> },
            { id: 'portfolio', name: 'Portfolio Manager', icon: <Briefcase size={14} /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 border transition-all ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-primaryAccent/10 to-glowAccent/10 border-primaryAccent text-primaryAccent shadow-[0_0_12px_rgba(255,106,0,0.08)]"
                  : "bg-white/5 border-white/5 text-textSecondary hover:border-primaryAccent/20 hover:text-white"
              }`}
            >
              {tab.icon}
              {tab.name}
            </button>
          ))}
        </div>

        {/* Inquiries */}
        {activeTab === 'inquiries' && (
          <div className="flex flex-col gap-6">
            <h2 className="text-lg font-bold text-white tracking-wide">Client Inquiries Database ({bookings.length})</h2>
            
            <div className="glass-panel border border-white/5 rounded-[24px] overflow-hidden shadow-glass-card">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-darkSecondary/35 border-b border-white/10 text-textSecondary font-bold uppercase tracking-wider">
                      <th className="p-4 sm:p-5">Date</th>
                      <th className="p-4 sm:p-5">Client Info</th>
                      <th className="p-4 sm:p-5">Service Needed</th>
                      <th className="p-4 sm:p-5">Message Notes</th>
                      <th className="p-4 sm:p-5">Attachment</th>
                      <th className="p-4 sm:p-5">Lead Status</th>
                      <th className="p-4 sm:p-5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-textSecondary/90 font-light">
                    {bookings.map((b) => (
                      <tr key={b.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4 sm:p-5 whitespace-nowrap font-mono">{b.date}</td>
                        <td className="p-4 sm:p-5">
                          <p className="font-bold text-white text-sm">{b.name}</p>
                          <p className="mt-0.5">{b.phone}</p>
                          {b.email && <p className="text-[10px] text-textSecondary/70 mt-0.5">{b.email}</p>}
                        </td>
                        <td className="p-4 sm:p-5">
                          <span className="bg-primaryAccent/10 border border-primaryAccent/25 text-primaryAccent px-2.5 py-1 rounded-lg font-bold text-[10px] uppercase">
                            {b.service}
                          </span>
                        </td>
                        <td className="p-4 sm:p-5 max-w-[200px] leading-relaxed">
                          <p className="line-clamp-2">{b.message || "No notes."}</p>
                        </td>
                        <td className="p-4 sm:p-5">
                          {b.imageThumbnail ? (
                            <a href={b.imageThumbnail} target="_blank" rel="noreferrer">
                              <img 
                                src={b.imageThumbnail} 
                                alt="Attachment" 
                                className="w-12 h-12 object-cover rounded-lg border border-primaryAccent/30 hover:scale-105 transition-transform"
                              />
                            </a>
                          ) : (
                            <span className="text-[10px] text-textSecondary/40 italic">None</span>
                          )}
                        </td>
                        <td className="p-4 sm:p-5">
                          <select
                            value={b.status}
                            onChange={(e) => handleUpdateStatus(b.id, e.target.value)}
                            className="bg-darkSecondary/80 border border-white/10 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-primaryAccent font-bold text-[10px] uppercase cursor-pointer"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </td>
                        <td className="p-4 sm:p-5 text-right">
                          <button
                            onClick={() => handleDeleteBooking(b.id)}
                            className="text-red-400 hover:text-red-300 p-2 hover:bg-red-500/10 rounded-lg transition-colors focus:outline-none"
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}

                    {bookings.length === 0 && (
                      <tr>
                        <td colSpan="7" className="p-8 text-center text-textSecondary/50 italic">
                          No client inquiries saved in local database yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Portfolio Manager */}
        {activeTab === 'portfolio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Add form */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <h2 className="text-lg font-bold text-white tracking-wide">Add New Portfolio Project</h2>
              
              <form 
                onSubmit={handleAddProject}
                className="glass-panel border border-primaryAccent/20 rounded-[24px] p-6 flex flex-col gap-4 bg-darkBg/60"
              >
                {uploadError && (
                  <div className="bg-red-950/40 border border-red-500/50 rounded-xl p-3 text-red-300 text-xs flex items-center gap-2">
                    <AlertCircle size={15} />
                    <span>{uploadError}</span>
                  </div>
                )}
                {uploadSuccess && (
                  <div className="bg-primaryAccent/10 border border-primaryAccent/50 rounded-xl p-3 text-primaryAccent text-xs flex items-center gap-2">
                    <Check size={15} />
                    <span>{uploadSuccess}</span>
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Project Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vintage Family Colorization"
                    value={projTitle}
                    onChange={(e) => setProjTitle(e.target.value)}
                    className="bg-darkSecondary/50 border border-white/10 hover:border-primaryAccent/20 focus:border-primaryAccent rounded-xl px-4 py-3 text-xs text-white focus:outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Category</label>
                    <select
                      value={projCategory}
                      onChange={(e) => setProjCategory(e.target.value)}
                      className="bg-darkSecondary/50 border border-white/10 hover:border-primaryAccent/20 focus:border-primaryAccent rounded-xl px-3 py-3 text-xs text-white focus:outline-none transition-all cursor-pointer font-bold"
                    >
                      <option value="background-remove">Background Remove</option>
                      <option value="background-replace">Background Replace</option>
                      <option value="old-photo-restore">Old Photo Restore</option>
                      <option value="object-remove">Object Remove</option>
                      <option value="family-edit">Family Edit</option>
                      <option value="clothing-change">Clothing Change</option>
                      <option value="passport-photos">Passport Photos</option>
                      <option value="resume-design">Resume Design</option>
                      <option value="document-editing">Document Editing</option>
                      <option value="product-ads">Product Ads</option>
                      <option value="social-media-designs">Social Media Designs</option>
                    </select>
                  </div>
                  
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Completed Date</label>
                    <input
                      type="date"
                      value={projDate}
                      onChange={(e) => setProjDate(e.target.value)}
                      className="bg-darkSecondary/50 border border-white/10 hover:border-primaryAccent/20 focus:border-primaryAccent rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Project Image</label>
                    <div className="flex gap-2 bg-darkSecondary/50 rounded-lg p-0.5 border border-white/5">
                      <button
                        type="button"
                        onClick={() => setProjImageSource('file')}
                        className={`px-2.5 py-1 text-[9px] font-bold uppercase rounded-md transition-all ${projImageSource === 'file' ? "bg-primaryAccent text-darkBg" : "text-textSecondary"}`}
                      >
                        Upload
                      </button>
                      <button
                        type="button"
                        onClick={() => setProjImageSource('url')}
                        className={`px-2.5 py-1 text-[9px] font-bold uppercase rounded-md transition-all ${projImageSource === 'url' ? "bg-primaryAccent text-darkBg" : "text-textSecondary"}`}
                      >
                        URL Link
                      </button>
                    </div>
                  </div>

                  {projImageSource === 'file' ? (
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => mainFileRef.current?.click()}
                        className="flex items-center justify-center gap-2 bg-darkSecondary hover:bg-darkSecondary/80 border border-white/10 rounded-xl px-4 py-2.5 text-[10px] font-bold tracking-wider uppercase transition-all"
                      >
                        <Upload size={12} />
                        Choose File
                      </button>
                      <span className="text-[10px] text-textSecondary truncate max-w-[150px]">
                        {projImageBase64 ? "Main Image loaded" : "No file (Max 2MB)"}
                      </span>
                      <input
                        ref={mainFileRef}
                        type="file"
                        accept="image/*"
                        onChange={(e) => compressFile(e.target.files[0], setProjImageBase64)}
                        className="hidden"
                      />
                    </div>
                  ) : (
                    <input
                      type="text"
                      placeholder="Paste image Unsplash or static URL"
                      value={projImageUrl}
                      onChange={(e) => setProjImageUrl(e.target.value)}
                      className="bg-darkSecondary/50 border border-white/10 hover:border-primaryAccent/20 focus:border-primaryAccent rounded-xl px-4 py-3 text-xs text-white focus:outline-none transition-all"
                    />
                  )}

                  {compressing && <p className="text-[9px] text-primaryAccent animate-pulse">Compressing...</p>}

                  {(projImageBase64 || projImageUrl) && (
                    <div className="w-20 h-20 rounded-lg overflow-hidden border border-primaryAccent/30 mt-1">
                      <img src={projImageSource === 'file' ? projImageBase64 : projImageUrl} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2.5 mt-1 border-t border-white/5 pt-3">
                  <input
                    type="checkbox"
                    id="hasBeforeAfter"
                    checked={projHasBeforeAfter}
                    onChange={(e) => setProjHasBeforeAfter(e.target.checked)}
                    className="w-4 h-4 rounded bg-darkSecondary border-white/10 text-primaryAccent focus:ring-0 cursor-pointer"
                  />
                  <label htmlFor="hasBeforeAfter" className="text-[10px] font-bold text-textSecondary uppercase tracking-wider cursor-pointer">
                    Enable Before & After comparison slider
                  </label>
                </div>

                {projHasBeforeAfter && (
                  <div className="flex flex-col gap-4 border border-white/5 bg-white/5 rounded-[20px] p-4">
                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-[9px] font-bold text-textSecondary uppercase tracking-wider">Before Image</label>
                      {projImageSource === 'file' ? (
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => beforeFileRef.current?.click()}
                            className="flex items-center justify-center gap-2 bg-darkSecondary border border-white/10 rounded-xl px-3 py-2 text-[10px] font-bold tracking-wider uppercase transition-all"
                          >
                            <Upload size={12} />
                            Choose Before
                          </button>
                          <span className="text-[10px] text-textSecondary truncate max-w-[120px]">
                            {projBeforeBase64 ? "Before loaded" : "No file"}
                          </span>
                          <input
                            ref={beforeFileRef}
                            type="file"
                            accept="image/*"
                            onChange={(e) => compressFile(e.target.files[0], setProjBeforeBase64)}
                            className="hidden"
                          />
                        </div>
                      ) : (
                        <input
                          type="text"
                          placeholder="Before image URL"
                          value={projBeforeUrl}
                          onChange={(e) => setProjBeforeUrl(e.target.value)}
                          className="bg-darkSecondary/50 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none transition-all"
                        />
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5 text-left">
                      <label className="text-[9px] font-bold text-textSecondary uppercase tracking-wider">After Image</label>
                      {projImageSource === 'file' ? (
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => afterFileRef.current?.click()}
                            className="flex items-center justify-center gap-2 bg-darkSecondary border border-white/10 rounded-xl px-3 py-2 text-[10px] font-bold tracking-wider uppercase transition-all"
                          >
                            <Upload size={12} />
                            Choose After
                          </button>
                          <span className="text-[10px] text-textSecondary truncate max-w-[120px]">
                            {projAfterBase64 ? "After loaded" : "No file"}
                          </span>
                          <input
                            ref={afterFileRef}
                            type="file"
                            accept="image/*"
                            onChange={(e) => compressFile(e.target.files[0], setProjAfterBase64)}
                            className="hidden"
                          />
                        </div>
                      ) : (
                        <input
                          type="text"
                          placeholder="After image URL"
                          value={projAfterUrl}
                          onChange={(e) => setProjAfterUrl(e.target.value)}
                          className="bg-darkSecondary/50 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none transition-all"
                        />
                      )}
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={compressing}
                  className="w-full py-3.5 bg-gradient-to-r from-primaryAccent to-glowAccent text-darkBg font-black rounded-xl text-xs uppercase tracking-widest shadow-glow-cyan hover:scale-[1.01] active:scale-[0.99] transition-transform cursor-pointer mt-2 disabled:opacity-50"
                >
                  Create Project Item
                </button>
              </form>
            </div>

            {/* Existing projects list */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <h2 className="text-lg font-bold text-white tracking-wide">Manage Existing Projects ({portfolioItems.length})</h2>
              
              <div className="glass-panel border border-white/5 rounded-[24px] p-5 shadow-glass-card max-h-[70vh] overflow-y-auto flex flex-col gap-3 bg-darkBg/60">
                {portfolioItems.map((project) => (
                  <div 
                    key={project.id}
                    className="flex justify-between items-center p-3 border border-white/5 bg-white/5 rounded-[20px] hover:border-primaryAccent/20 transition-all gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-12 h-12 object-cover rounded-lg border border-white/15"
                      />
                      <div className="text-left">
                        <h4 className="text-xs font-bold text-white truncate max-w-[220px]">{project.title}</h4>
                        <span className="text-[9px] font-mono text-primaryAccent font-bold uppercase tracking-wider block mt-0.5">
                          {project.category.replace('-', ' ')}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteProject(project.id)}
                      className="text-red-400 hover:text-red-300 p-2 hover:bg-red-500/10 rounded-lg transition-colors focus:outline-none shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}

                {portfolioItems.length === 0 && (
                  <p className="text-xs text-textSecondary/50 italic py-8 text-center">No portfolio items found.</p>
                )}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
