import React from 'react';
import { Trophy, Users, Heart, TreePine, MapPin, CheckCircle2, Star, Sparkles, ArrowRight, Waves, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const AchievementPage = () => {
  const stats = [
    { id: 1, label: "Lives Impacted", value: "50k+", icon: <Users size={24} />, color: "bg-orange-50" },
    { id: 2, label: "Trees Planted", value: "10k+", icon: <TreePine size={24} />, color: "bg-emerald-50" },
    { id: 3, label: "Meals (Annadaan)", value: "200k+", icon: <Heart size={24} />, color: "bg-red-50" },
    { id: 4, label: "Gau Seva Units", value: "12+", icon: <Star size={24} />, color: "bg-yellow-50" },
  ];

  const milestones = [
    { year: "2023", title: "National Excellence", desc: "Recognized for tribal welfare along the Narmada belt.", icon: <Trophy /> },
    { year: "2021", title: "Narmada Swachhta", desc: "Restored 15km of sacred riverbank through Vedic waste systems.", icon: <Waves /> },
    { year: "2018", title: "Foundation Pillars", desc: "Grew from 5 seekers to 500+ global dedicated volunteers.", icon: <ShieldCheck /> }
  ];

  return (
    <>
    <section className="relative h-[100vh] w-full flex items-center justify-center overflow-hidden bg-[#800000]">
      {/* 1. CINEMATIC BACKGROUND LAYER */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center scale-110 animate-ken-burns opacity-60"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1545127398-14699f92334b?q=80&w=1935&auto=format&fit=crop')` 
          }}
        />
        {/* Deep Gradient Shading for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#800000]/80 via-transparent to-[#FCFAF7]" />
      </div>

      {/* 2. MAIN CONTENT LAYER */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
        
        {/* Floating Badge */}
        <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-10 animate-fade-in-up">
          <Sparkles size={16} className="text-[#C5A059]" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em]">
            Since 2012 • Sacred Service
          </span>
        </div>

        {/* Massive Editorial Heading */}
        <div className="overflow-hidden mb-8">
          <h1 className="text-6xl md:text-9xl font-serif font-bold tracking-tighter leading-none animate-reveal-text">
            Legacy of{" "}
            <span className="text-[#C5A059] italic">Grace.</span>
          </h1>
        </div>

        {/* High-Impact Philosophy */}
        <p className="max-w-2xl mx-auto text-lg md:text-2xl font-light text-white/80 leading-relaxed mb-12 animate-fade-in delay-500">
          Transforming lives through <span className="font-medium text-white italic">Seva</span>—the 
          ancient path of selfless devotion to the divine in every soul.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in delay-700">
          <button className="group relative px-10 py-5 bg-[#C5A059] text-[#800000] rounded-full font-bold uppercase text-[11px] tracking-[0.2em] overflow-hidden transition-all hover:pr-14 shadow-2xl">
            <span className="relative z-10">Our Initiatives</span>
            <Heart className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300" size={18} />
          </button>
          
          <button className="px-10 py-5 bg-white/5 border border-white/20 rounded-full font-bold uppercase text-[11px] tracking-[0.2em] backdrop-blur-sm hover:bg-white/10 transition-all">
            Join the Sangha
          </button>
        </div>
      </div>

      {/* 3. SCROLL INDICATOR */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40">
        <div className="w-[1px] h-16 bg-gradient-to-b from-[#C5A059] to-transparent" />
        <span className="text-[9px] uppercase tracking-[0.5em] text-[#800000] font-bold">Scroll</span>
      </div>

      {/* 4. DECORATIVE SIDE TEXT */}
      <div className="hidden lg:block absolute left-10 top-1/2 -translate-y-1/2 -rotate-90 origin-left opacity-20">
        <span className="text-[10px] font-bold uppercase tracking-[1em] text-white whitespace-nowrap">
          SHREE RADHARANI FOUNDATION
        </span>
      </div>

      {/* 5. CUSTOM ANIMATIONS (Embed in index.css or style tag) */}
      <style>{`
        @keyframes ken-burns {
          0% { transform: scale(1); }
          100% { transform: scale(1.15); }
        }
        @keyframes reveal-text {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fade-in-up {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-ken-burns { animation: ken-burns 20s ease-out forwards; }
        .animate-reveal-text { animation: reveal-text 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out forwards; }
      `}</style>
    </section>
    <div className="min-h-screen bg-[#FCFAF7] font-sans selection:bg-[#C5A059] selection:text-white">
      
      {/* --- 1. MINIMALIST HEADER SECTION --- */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Abstract Golden Light */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C5A059]/5 rounded-full blur-[120px] -z-10 animate-pulse" />
        
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#C5A059] mb-6 block">
            Impact Report 2026
          </span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-[#1A1A1A] mb-8 tracking-tighter leading-none">
            Legacy of <span className="text-[#800000] italic">Grace.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 font-light leading-relaxed max-w-2xl mx-auto">
            Quantifying the intangible. A journey of selfless service and 
            the restoration of sacred ecosystems.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- 2. FLOATING IMPACT TILES --- */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 -mt-10 mb-32">
          {stats.map((stat) => (
            <div key={stat.id} className="bg-white/60 backdrop-blur-xl border border-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group">
              <div className={`${stat.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-6 text-[#800000] group-hover:scale-110 transition-transform`}>
                {stat.icon}
              </div>
              <p className="text-3xl md:text-5xl font-serif font-bold text-[#1A1A1A] mb-1">{stat.value}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* --- 3. EDITORIAL BENTO GRID --- */}
        <div className="grid grid-cols-12 gap-6 mb-32">
          {/* Featured Achievement */}
          <div className="col-span-12 lg:col-span-8 bg-[#800000] rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden group">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-8">
                    <div className="h-px w-8 bg-[#C5A059]"></div>
                    <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#C5A059]">Major Initiative</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-[0.9]">Narmada <br/><span className="italic text-[#C5A059]">Eco-Restoration</span></h2>
                <p className="text-white/70 text-lg max-w-md font-light leading-relaxed">
                  Combining modern hydrology with Vedic environmentalism to preserve 
                  the sanctity of India's most mystical river.
                </p>
              </div>
              <button className="mt-12 flex items-center gap-3 text-[#C5A059] font-bold uppercase text-[10px] tracking-widest hover:gap-5 transition-all">
                Read Case Study <ArrowRight size={16} />
              </button>
            </div>
            {/* Abstract Decorative Element */}
            <Waves className="absolute -bottom-20 -right-20 w-96 h-96 text-white opacity-[0.03] rotate-12" />
          </div>

          {/* Secondary Achievement */}
          <div className="col-span-12 lg:col-span-4 bg-[#C5A059] rounded-[3rem] p-12 flex flex-col justify-end text-[#800000] relative group">
             <Trophy size={60} className="absolute top-12 left-12 opacity-20 group-hover:scale-125 transition-transform duration-700" />
             <h3 className="text-3xl font-serif font-bold mb-4">Pillar of <br/>Ethics</h3>
             <p className="font-medium text-lg leading-snug">
               Ranked #1 in transparent non-profit governance within the region.
             </p>
          </div>
        </div>

        {/* --- 4. THE GOLDEN THREAD (Timeline) --- */}
        <div className="max-w-5xl mx-auto mb-40">
           <div className="flex flex-col md:flex-row gap-20">
              <div className="md:w-1/3">
                 <h2 className="text-4xl font-serif font-bold sticky top-40 text-[#1A1A1A]">
                    The <span className="text-[#C5A059]">Timeline</span> <br/>of Seva
                 </h2>
              </div>
              <div className="md:w-2/3 border-l border-slate-200 pl-12 space-y-24">
                {milestones.map((item, i) => (
                    <div key={i} className="relative group">
                       <div className="absolute -left-[53px] top-0 w-10 h-10 bg-[#FCFAF7] border border-slate-200 rounded-full flex items-center justify-center text-[#800000] group-hover:bg-[#C5A059] group-hover:text-white transition-colors duration-500">
                          {React.cloneElement(item.icon, { size: 18 })}
                       </div>
                       <span className="text-sm font-bold text-[#C5A059] mb-2 block">{item.year}</span>
                       <h4 className="text-2xl font-serif font-bold text-[#1A1A1A] mb-4">{item.title}</h4>
                       <p className="text-slate-500 font-light leading-relaxed">{item.desc}</p>
                    </div>
                ))}
              </div>
           </div>
        </div>

        {/* --- 5. MINIMAL CTA --- */}
        <div className="mb-40 text-center border-t border-slate-200 pt-40">
           <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#1A1A1A] mb-10">
              Every drop makes <br/> the <span className="italic text-[#800000]">Ocean.</span>
           </h2>
           <div className="flex justify-center gap-4">
              <Link to="/donation" className="bg-[#800000] text-white px-10 py-5 rounded-full font-bold uppercase text-[10px] tracking-[0.2em] hover:bg-[#C5A059] transition-all">
                 Support Our Work
              </Link>
           </div>
        </div>

      </div>
    </div>
    </>
  );
};

export default AchievementPage;