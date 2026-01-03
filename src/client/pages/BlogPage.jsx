import React, { useState } from 'react';
import { Search, ArrowRight, Calendar, Clock, ChevronRight, Sparkles, Filter, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Spiritual', 'Impact', 'Events', 'Gau Seva', 'Vedic Wisdom'];

  const blogs = [
    {
      id: 1,
      category: "Spiritual",
      title: "The Alchemy of Seva: Finding Peace in Service",
      excerpt: "Exploring the ancient Vedic philosophy of Nishkama Karma and how selfless service transforms the modern heart.",
      author: "Swami Ji",
      date: "Oct 12, 2025",
      readTime: "8 min",
      image: "https://images.unsplash.com/photo-1545127398-14699f92334b?auto=format&fit=crop&q=80&w=800",
      featured: true
    },
    {
      id: 2,
      category: "Impact",
      title: "Green Canopy: 10,000 Trees Along Narmada",
      excerpt: "A deep dive into our reforestation project and the indigenous species bringing the riverbanks back to life.",
      author: "Aditi Sharma",
      date: "Oct 08, 2025",
      readTime: "5 min",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800",
      featured: false
    },
    {
      id: 3,
      category: "Gau Seva",
      title: "The Sacred Bond: Why We Protect the Mother Cow",
      excerpt: "Understanding the spiritual and ecological significance of our Gau Shala and the indigenous breeds we serve.",
      author: "Dr. Rajesh Verma",
      date: "Sep 30, 2025",
      readTime: "12 min",
      image: "https://images.unsplash.com/photo-1543733216-49297c82301c?auto=format&fit=crop&q=80&w=800",
      featured: false
    }
  ];

  return (
    <div className="min-h-screen bg-[#FCFAF7] font-sans selection:bg-[#800000] selection:text-white">
      
      {/* --- 1. MINIMALIST SEARCH & HEADER --- */}
      <header className="pt-32 pb-16 px-6 max-w-7xl mx-auto border-b border-slate-200/60">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[#C5A059] font-black text-[10px] uppercase tracking-[0.5em] mb-4">
              <Sparkles size={14} /> Chronicles of Grace
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-[#1A1A1A] leading-none tracking-tighter">
              Insights & <br/><span className="italic text-[#800000]">Reflections.</span>
            </h1>
          </div>
          
          {/* Search Bar */}
          <div className="relative group w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-[#800000] transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search wisdom..." 
              className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-[#C5A059]/20 transition-all text-sm"
            />
          </div>
        </div>

        {/* Category Navigation */}
        <nav className="flex flex-wrap gap-4 mt-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                activeCategory === cat 
                ? 'bg-[#800000] text-white shadow-lg shadow-maroon/20' 
                : 'bg-white border border-slate-100 text-slate-500 hover:border-[#C5A059]'
              }`}
            >
              {cat}
            </button>
          ))}
        </nav>
      </header>

      {/* --- 2. FEATURED POST (Cinematic Aspect) --- */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        {blogs.filter(b => b.featured).map(post => (
          <div key={post.id} className="group relative w-full h-[600px] rounded-[3rem] overflow-hidden flex items-end">
            <div className="absolute inset-0 z-0">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0000] via-[#1A0000]/40 to-transparent" />
            </div>
            
            <div className="relative z-10 p-10 md:p-20 text-white max-w-4xl">
              <div className="flex items-center gap-4 mb-6">
                <span className="bg-[#C5A059] text-[#800000] text-[9px] font-black uppercase px-3 py-1 rounded-full">{post.category}</span>
                <span className="text-white/60 text-xs flex items-center gap-2"><Calendar size={14}/> {post.date}</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 tracking-tight group-hover:text-[#C5A059] transition-colors cursor-pointer">
                {post.title}
              </h2>
              <p className="text-white/70 text-lg font-light mb-8 max-w-2xl line-clamp-2">
                {post.excerpt}
              </p>
              <Link to={`/blog/${post.id}`} className="inline-flex items-center gap-3 font-bold uppercase text-[10px] tracking-widest border-b border-white/20 pb-2 hover:border-[#C5A059] transition-all">
                Read Masterpiece <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* --- 3. THE CHRONICLE GRID --- */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogs.filter(b => !b.featured).map((post) => (
            <div key={post.id} className="group cursor-pointer">
              <div className="relative h-80 rounded-[2.5rem] overflow-hidden mb-8">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-6 left-6">
                   <span className="bg-white/90 backdrop-blur-md text-[#800000] text-[9px] font-black uppercase px-4 py-2 rounded-full shadow-sm">
                     {post.category}
                   </span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                  <span className="flex items-center gap-1.5"><Calendar size={12} /> {post.date}</span>
                  <span className="flex items-center gap-1.5"><Clock size={12} /> {post.readTime}</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#1A1A1A] group-hover:text-[#800000] transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-slate-500 font-light text-sm leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/20 flex items-center justify-center text-[#800000] text-[10px] font-bold">
                      {post.author[0]}
                    </div>
                    <span className="text-[11px] font-bold text-[#1A1A1A]">{post.author}</span>
                  </div>
                  <ChevronRight className="text-[#C5A059] group-hover:translate-x-2 transition-transform" size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- 4. NEWSLETTER BENTO --- */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="bg-[#800000] rounded-[4rem] p-12 md:p-24 relative overflow-hidden flex flex-col items-center text-center">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
               style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/paper-fibers.png")` }} />
          
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8">Wisdom in <br/><span className="text-[#C5A059]">Your Inbox.</span></h2>
            <p className="text-white/60 text-lg font-light mb-12 leading-relaxed">
              Join 15,000+ seekers who receive our monthly reflections on spirituality, 
              environment, and humanitarian service.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 w-full">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-8 py-5 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#C5A059] transition-all"
              />
              <button className="bg-[#C5A059] text-[#800000] px-10 py-5 rounded-2xl font-bold uppercase text-[10px] tracking-[0.2em] hover:bg-white transition-all shadow-2xl">
                Subscribe
              </button>
            </form>
          </div>

          <Tag className="absolute -bottom-10 -left-10 text-white/5 w-64 h-64 -rotate-12" />
          <Filter className="absolute -top-10 -right-10 text-white/5 w-64 h-64 rotate-12" />
        </div>
      </section>

    </div>
  );
};

export default BlogPage;