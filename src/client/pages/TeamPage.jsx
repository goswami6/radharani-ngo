import React from 'react';
import { Mail, Linkedin, Twitter, Heart, ShieldCheck, Users, Sparkles,ArrowRight } from 'lucide-react';
import TrusteeSection from '../components/TrusteeSection';


const TeamPage = () => {

  const coreTeam = [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      role: "Ayurvedic Medical Director",
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=2070",
      linkedin: "#",
    },
    {
      id: 2,
      name: "Sneha Sharma",
      role: "Operations Manager",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976",
      linkedin: "#",
    },
    {
      id: 3,
      name: "Amit Patel",
      role: "Community Outreach",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070",
      linkedin: "#",
    },
    {
      id: 4,
      name: "Priya Mehta",
      role: "Education Coordinator",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961",
      linkedin: "#",
    }
  ];

  return (

    <div className="min-h-screen bg-[#FCFAF7]">
      {/* --- HERITAGE HERO SECTION --- */}
      <section className="relative h-[100vh] flex items-center justify-center overflow-hidden bg-[#800000]">
        {/* Parallax Background with Low Opacity */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-fixed bg-center opacity-30 scale-105 animate-subtle-zoom"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=2070&auto=format&fit=crop')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#800000] via-transparent to-[#800000]"></div>
        </div>

        {/* Content Area */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center animate-reveal">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/20 text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.4em] mb-12">
            <Sparkles size={12} className="animate-pulse" />
            The Radharani Sangha
          </div>

          <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-10 tracking-tight leading-none">
            The Hearts Behind <br />
            <span className="text-[#C5A059] italic">Our Mission</span>
          </h1>

          <p className="text-white/80 max-w-xl mx-auto text-lg md:text-xl font-light tracking-wide leading-relaxed">
            United by a single purpose: to serve the divine by <span className="text-[#C5A059] italic">uplifting humanity</span>.
          </p>
        </div>

        {/* Traditional Scroll Down */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#C5A059] to-transparent"></div>
        </div>
      </section>
      <TrusteeSection />

      <div className="max-w-7xl mx-auto px-6 py-24">

        {/* --- STATS BAR (The Foundation Pillars) --- */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-32 bg-white border border-[#800000]/5 p-12 rounded-3xl shadow-xl shadow-maroon/5 relative overflow-hidden">
          {/* Subtle Decorative Corner */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/5 rounded-bl-full pointer-events-none"></div>

          {[
            { label: "Volunteers", value: "200+" },
            { label: "Active Projects", value: "15+" },
            { label: "Lives Impacted", value: "10k+" },
            { label: "Villages Served", value: "50+" },
          ].map((stat, i) => (
            <div key={i} className="text-center relative group">
              <p className="text-4xl font-serif font-bold text-[#800000] mb-2 group-hover:scale-110 transition-transform duration-500">{stat.value}</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">{stat.label}</p>
              {i !== 3 && <div className="hidden lg:block absolute right-[-15%] top-1/2 -translate-y-1/2 w-px h-10 bg-[#800000]/10"></div>}
            </div>
          ))}
        </div>

        {/* --- CORE TEAM SECTION --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#1a1a1a] mb-6">
              Our <span className="text-[#800000]">Dedicated</span> Guardians
            </h3>
            <p className="text-slate-500 leading-relaxed font-light">
              Our team consists of selfless individuals committed to the Vedic path of service,
              ensuring every project reaches the hearts of those in need.
            </p>
          </div>
          <ShieldCheck className="text-[#C5A059] hidden md:block" size={64} opacity={0.2} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {coreTeam.map((member) => (
            <div key={member.id} className="group cursor-pointer">
              <div className="relative h-[450px] overflow-hidden rounded-2xl bg-white mb-6 border border-[#800000]/5 shadow-lg group-hover:shadow-2xl group-hover:border-[#C5A059]/30 transition-all duration-500">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                {/* Information Overlay */}
                <div className="absolute inset-x-4 bottom-4 bg-[#800000] p-6 rounded-xl transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="flex justify-between items-center text-white mb-2">
                    <p className="text-xs uppercase tracking-widest font-bold opacity-70">Connect</p>
                    <div className="flex gap-3">
                      <Linkedin size={14} className="hover:text-[#C5A059]" />
                      <Twitter size={14} className="hover:text-[#C5A059]" />
                    </div>
                  </div>
                  <div className="h-px bg-white/10 my-3"></div>
                  <p className="text-white text-xs font-light italic">"Dedicated to Seva since 2015."</p>
                </div>
              </div>
              <div className="text-center">
                <h4 className="text-xl font-serif font-bold text-gray-900 mb-1">{member.name}</h4>
                <p className="text-[#800000] text-[10px] font-bold uppercase tracking-[0.2em]">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* --- CTA SECTION (The Call to Community) --- */}
        <div className="mt-40 bg-[#800000] rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden group">
          {/* Background Motif */}
          <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
            <Heart size={400} className="text-white fill-white" />
          </div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8">
              Become the <span className="text-[#C5A059]">Change</span>
            </h2>
            <p className="text-white/70 mb-12 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed">
              We are always seeking soulful professionals and compassionate hearts
              to help expand our ripples of impact.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-4 bg-[#C5A059] text-[#800000] px-12 py-5 rounded-full font-bold uppercase text-xs tracking-[0.3em] hover:bg-white transition-all shadow-2xl active:scale-95"
            >
              Join the Movement <ArrowRight size={16} />
            </a>
          </div>
        </div>

      </div>

      {/* Re-using your Animation Styles */}
      <style>{`
        @keyframes reveal {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes subtle-zoom {
          from { transform: scale(1.05); }
          to { transform: scale(1.1); }
        }
        .animate-reveal {
          animation: reveal 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        .animate-subtle-zoom {
          animation: subtle-zoom 20s linear infinite alternate;
        }
      `}</style>
    </div>
  );
};

export default TeamPage;











