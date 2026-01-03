import React from 'react';
import { Link } from 'react-router-dom';
import {
  Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube,
  ArrowUpRight, Heart, Sparkles, Send, ShieldCheck, ChevronRight
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Our Journey", path: "/about" },
    { name: "Leadership", path: "/team" },
    { name: "Transparency", path: "/certifications" },
    { name: "Visual Gallery", path: "/gallery" },
    { name: "Seva (Donate)", path: "/donation" },
  ];

  const sevaInitiatives = [
    { name: "Gau Seva Mission", path: "/projects" },
    { name: "Annadaan Seva", path: "/projects" },
    { name: "Vedic Pathshala", path: "/projects" },
    { name: "Narmada Swachhta", path: "/projects" },
  ];

  return (
    <footer className="relative bg-[#1A0000] text-white pt-24 pb-10 overflow-hidden">
      {/* 🎨 Premium Background Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/paper-fibers.png")` }} />

      {/* 🌟 Decorative Gradient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#C5A059]/10 blur-[100px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* --- SECTION 1: THE BRAND & NEWSLETTER CARD --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24 items-center">
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3 sm:gap-4 mb-8 group"
            >
              {/* Logo */}
              <img
                src="/logo.jpeg"
                alt="Shree Radharani Charitable Foundation Logo"
                className="
        h-28 w-28
        sm:h-16 sm:w-16 
        md:h-24 md:w-24
        object-cover 
        rounded-full
      "
              />

              {/* Text */}
              <div className="leading-tight">
                <h2 className="
      text-lg sm:text-xl md:text-2xl 
      font-serif font-bold 
      tracking-tight 
      text-white
    ">
                  Shree Radharani
                </h2>

                <p className="
      text-[9px] sm:text-[10px] md:text-xs
      text-[#C5A059] 
      font-bold 
      uppercase 
      tracking-[0.25em] 
      mt-1
    ">
                  Charitable Foundation
                </p>
              </div>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
              Rooted in Vedic wisdom, we serve the divine through selfless action on the holy banks of Narmada. Every contribution is a seed of hope.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Youtube, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#C5A059] hover:bg-[#C5A059] hover:text-[#1A0000] transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative bg-[#800000] rounded-3xl p-1 md:p-1 shadow-2xl overflow-hidden group">
              <div className="bg-[#1A0000] rounded-[1.4rem] p-8 md:p-10 flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles size={16} className="text-[#C5A059]" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Join the Sangha</span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold italic">Stay updated with our Seva</h3>
                </div>
                <form className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-[#C5A059] w-full md:w-64"
                  />
                  <button className="bg-[#C5A059] text-[#1A0000] font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-white transition-all text-xs uppercase tracking-widest">
                    Subscribe <Send size={14} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* --- SECTION 2: LINKS & CONTACT GRID --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-12 mb-20 border-t border-white/5 pt-20">

          <div className="lg:col-span-2">
            <h4 className="text-[#C5A059] text-xs font-bold uppercase tracking-[0.2em] mb-8">Foundation</h4>
            <ul className="space-y-4">
              {quickLinks.map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                    <ChevronRight size={12} className="text-[#C5A059] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[#C5A059] text-xs font-bold uppercase tracking-[0.2em] mb-8">Sacred Projects</h4>
            <ul className="space-y-4">
              {sevaInitiatives.map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#800000] border border-[#C5A059]/30" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-7">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white/[0.02] border border-white/5 p-8 rounded-3xl">
              <div className="space-y-6">
                <h4 className="text-white text-sm font-bold flex items-center gap-2">
                  <MapPin size={16} className="text-[#C5A059]" /> Reach Us
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  678G, Nyay Khand 1, Indirapuram, <br />
                  Ghaziabad, Uttar Pradesh - 201014
                </p>
                <div className="flex items-center gap-2 text-[#C5A059] text-[10px] font-bold uppercase tracking-widest border border-[#C5A059]/20 px-3 py-1 rounded-full w-fit">
                  <ShieldCheck size={12} /> Registered NGO
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-white text-sm font-bold flex items-center gap-2">
                  <Phone size={16} className="text-[#C5A059]" /> Contact
                </h4>
                <a href="tel:+919598923118" className="block text-gray-400 hover:text-white font-mono text-sm">+91 000000000</a>
                <a href="mailto:contact@radharaniseva.org" className="block text-gray-400 hover:text-white text-sm truncate">shreeradharanicharitablefoundation.com</a>
                <div className="pt-2 flex items-center gap-3 grayscale opacity-50">
                  <span className="text-[10px] font-black italic tracking-tighter border border-white/20 px-2 py-0.5 rounded">UPI</span>
                  <span className="text-[10px] font-black italic tracking-tighter border border-white/20 px-2 py-0.5 rounded">80G</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- SECTION 3: LEGAL FOOTNOTE --- */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em]">
            © {currentYear} Shree Radharani Charitable Foundation
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-gray-600 hover:text-white text-[10px] uppercase tracking-widest">Privacy</Link>
            <Link to="/terms" className="text-gray-600 hover:text-white text-[10px] uppercase tracking-widest">Terms</Link>
            <div className="h-4 w-[1px] bg-white/10" />
            <p className="text-[10px] text-gray-400 font-medium flex items-center gap-2">
              Handcrafted with <Heart size={12} className="text-[#800000] fill-[#800000] animate-pulse" /> for the Sangha
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}