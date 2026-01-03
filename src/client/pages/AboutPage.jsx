import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import TrusteeSection from '../components/TrusteeSection'
import { Sparkles, MousePointer2 } from 'lucide-react';
import { ArrowRight, Phone, CheckCircle2 } from 'lucide-react';
import { Target, Eye, Heart, Shield, ChevronDown, ChevronUp, Star } from 'lucide-react';

const AboutPage = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <>
      {/* hero */}
      <section className="relative h-[100vh] flex items-center justify-center overflow-hidden bg-[#FCFAF7]">
        {/* 1. SPIRITUAL PARALLAX BACKGROUND */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-fixed bg-center"
          style={{
            // Use an image that reflects the serene banks of a river or a temple morning
            backgroundImage: `url('https://images.unsplash.com/photo-1545127398-14699f92334b?q=80&w=1935&auto=format&fit=crop')`,
          }}
        >
          {/* Royal Maroon & Gold Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#800000]/60 via-[#800000]/40 to-[#FCFAF7]"></div>
        </div>

        {/* 2. CONTENT AREA */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/20 text-white text-[10px] font-bold uppercase tracking-[0.4em] mb-12 backdrop-blur-md animate-fade-in">
            <Sparkles size={12} className="text-[#C5A059]" />
            Eternal Service • Since 2012
          </div>

          {/* Elegant Heading */}
          <h1 className="text-6xl md:text-9xl font-serif font-bold text-white mb-8 tracking-tight leading-none">
            Our <span className="text-[#C5A059] italic">Story</span>
          </h1>

          {/* High-Impact One-Liner */}
          <p className="text-white/90 max-w-2xl mx-auto text-lg md:text-2xl font-light leading-relaxed tracking-wide mb-12">
            A spiritual movement dedicated to the physical and conscious upliftment
            of humanity through the ancient wisdom of <span className="text-[#C5A059] font-medium italic underline underline-offset-8">Seva</span>.
          </p>
          {/* Scroll Indicator */}
          <div className="absolute bottom-[-80px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-60">
            <div className="w-[1px] h-20 bg-gradient-to-b from-[#C5A059] to-transparent"></div>
            <span className="text-[8px] uppercase tracking-[0.5em] text-[#800000] font-black">Scroll</span>
          </div>
        </div>

        {/* 3. DECORATIVE SIDE TEXT (Heritage Brand Feel) */}
        <div className="hidden xl:block absolute left-12 top-1/2 -translate-y-1/2 -rotate-90 origin-left">
          <span className="text-[9px] text-[#800000] font-bold uppercase tracking-[1.2em] whitespace-nowrap opacity-40">
            SHREE RADHARANI CHARITABLE FOUNDATION
          </span>
        </div>

        <div className="hidden xl:block absolute right-12 top-1/2 -translate-y-1/2 rotate-90 origin-right">
          <span className="text-[9px] text-[#800000] font-bold uppercase tracking-[1.2em] whitespace-nowrap opacity-40">
            SERVICE TO HUMANITY IS SERVICE TO GOD
          </span>
        </div>
      </section>
      {/* our story */}
      <section id="our-story" className="relative overflow-hidden bg-white py-24">
        {/* Subtle Gold Decorative Elements */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl opacity-60"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* LEFT CONTENT */}
            <div className="order-2 lg:order-1">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C5A059]/10 text-[#8E6F3E] text-xs font-bold uppercase tracking-widest mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse"></span>
                Our Legacy of Service
              </div>

              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-[1.2] mb-8">
                Empowering Humanity through <br />
                <span className="text-[#C5A059]">Wisdom & Compassion</span>
              </h2>

              <p className="text-slate-600 text-lg leading-relaxed mb-10">
                The Shivayantra Foundation is dedicated to the holistic upliftment of
                society. By blending spiritual values with modern social initiatives,
                we serve the underprivileged through sustainable education,
                accessible healthcare, and dedicated community nourishment.
              </p>

              {/* Impact Highlights - Icons changed to Gold */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div className="flex items-start gap-3 group">
                  <CheckCircle2 className="text-[#C5A059] mt-1 flex-shrink-0 transition-transform group-hover:scale-110" size={20} />
                  <p className="text-gray-700 font-semibold text-sm tracking-tight">Vedic & Modern Education</p>
                </div>
                <div className="flex items-start gap-3 group">
                  <CheckCircle2 className="text-[#C5A059] mt-1 flex-shrink-0 transition-transform group-hover:scale-110" size={20} />
                  <p className="text-gray-700 font-semibold text-sm tracking-tight">Holistic Healthcare Seva</p>
                </div>
                <div className="flex items-start gap-3 group">
                  <CheckCircle2 className="text-[#C5A059] mt-1 flex-shrink-0 transition-transform group-hover:scale-110" size={20} />
                  <p className="text-gray-700 font-semibold text-sm tracking-tight">Spiritual Awareness Programs</p>
                </div>
                <div className="flex items-start gap-3 group">
                  <CheckCircle2 className="text-[#C5A059] mt-1 flex-shrink-0 transition-transform group-hover:scale-110" size={20} />
                  <p className="text-gray-700 font-semibold text-sm tracking-tight">Purna Shakti Food Initiative</p>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-wrap gap-5">
                <Link
                  to="/about"
                  className="group flex items-center gap-2 bg-[#1A1A1A] text-white px-9 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-[#C5A059] transition-all shadow-xl shadow-black/10 active:scale-95"
                >
                  Our Philosophy
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/contact"
                  className="flex items-center gap-2 bg-transparent border-2 border-gray-100 text-gray-800 px-9 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:border-[#C5A059] hover:text-[#C5A059] transition-all active:scale-95"
                >
                  <Phone size={18} className="opacity-70" />
                  Connect With Us
                </Link>
              </div>
            </div>

            {/* RIGHT VISUAL SECTION */}
            <div className="relative order-1 lg:order-2">
              {/* The Main Image with Golden Border Glow */}
              <div className="relative z-10 group">
                <div className="absolute inset-0 bg-[#C5A059]/20 rounded-[2.5rem] blur-2xl group-hover:blur-3xl transition-all -z-10"></div>
                <img
                  src="https://t3.ftcdn.net/jpg/06/06/47/44/360_F_606474445_KndjSzp1pWoFZM5Jd0kRY67ilfyZeOst.jpg"
                  alt="Shivayantra Foundation Impact"
                  className="rounded-[2.5rem] shadow-2xl w-full aspect-[4/5] object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                />

                {/* Floating Impact Card - Updated with Logo Colors */}
                <div className="absolute -bottom-8 -left-8 bg-white p-7 rounded-3xl shadow-2xl hidden md:block max-w-[220px] border border-[#C5A059]/10">
                  <div className="text-[#C5A059] font-serif font-bold text-4xl mb-1">10k+</div>
                  <div className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] leading-tight">
                    Hearts Touched Through Sacred Service
                  </div>
                </div>
              </div>

              {/* Decorative Background Circles */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#C5A059]/5 rounded-full -z-10 blur-2xl"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-[8px] border-[#C5A059]/10 rounded-full -z-10"></div>
            </div>

          </div>
        </div>
      </section>

      {/* mission & vision */}
      <section className="bg-white py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">

          {/* SECTION HEADER */}
          <div className="text-center mb-20">
            <h2 className="text-xs font-bold text-[#C5A059] uppercase tracking-[0.4em] mb-4">
              Our Purpose & Path
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight">
              Our <span className="text-[#C5A059]">Mission</span> & Vision
            </h3>
            <div className="w-20 h-1 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mx-auto mt-8"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

            {/* LEFT: CORE PILLARS (Stats/Values) */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-[#FAF9F6] p-10 rounded-[2.5rem] border border-[#C5A059]/10 shadow-sm">
                <h4 className="text-xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-3">
                  <Star size={22} className="text-[#C5A059]" /> Core Values
                </h4>
                <ul className="space-y-8">
                  <li className="flex gap-5">
                    <div className="bg-white p-3.5 rounded-2xl shadow-md text-[#C5A059] flex-shrink-0">
                      <Heart size={24} fill="currentColor" className="opacity-80" />
                    </div>
                    <div>
                      <p className="text-xs text-[#8E6F3E] font-bold uppercase tracking-widest mb-1">Compassion</p>
                      <p className="text-sm text-gray-600 font-medium">Serving every soul with unconditional love and empathy.</p>
                    </div>
                  </li>
                  <li className="flex gap-5">
                    <div className="bg-white p-3.5 rounded-2xl shadow-md text-[#C5A059] flex-shrink-0">
                      <Shield size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-[#8E6F3E] font-bold uppercase tracking-widest mb-1">Integrity</p>
                      <p className="text-sm text-gray-600 font-medium">Transparent and ethical stewardship of every contribution.</p>
                    </div>
                  </li>
                  <li className="flex gap-5">
                    <div className="bg-white p-3.5 rounded-2xl shadow-md text-[#C5A059] flex-shrink-0">
                      <Target size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-[#8E6F3E] font-bold uppercase tracking-widest mb-1">Action</p>
                      <p className="text-sm text-gray-600 font-medium">Moving beyond words to create measurable social impact.</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-[#1A1A1A] p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                <p className="italic text-lg font-light leading-relaxed relative z-10 text-gray-200">
                  "Realizing the divine within by serving the divine in others."
                </p>
                <p className="mt-5 font-bold text-[#C5A059] tracking-widest text-xs uppercase">— Shivayantra Philosophy</p>
                <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-[#C5A059]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              </div>
            </div>

            {/* RIGHT: DETAILED MISSION/VISION SECTION */}
            <div className="lg:col-span-8">
              <div className="prose prose-lg max-w-none">
                <p className="text-2xl font-serif text-gray-800 leading-snug mb-8">
                  The Shivayantra Foundation exists to bridge the gap between
                  <span className="text-[#8E6F3E] font-bold"> spiritual wisdom </span>
                  and <span className="text-[#8E6F3E] font-bold"> social welfare</span>, creating a world where no one is left behind.
                </p>

                {/* Collapsible Content */}
                <div className={`relative transition-all duration-700 overflow-hidden ${isExpanded ? 'max-h-[2000px]' : 'max-h-[400px]'}`}>

                  <div className="mb-10 group">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-[#C5A059]/10 rounded-full flex items-center justify-center text-[#C5A059]">
                        <Eye size={24} />
                      </div>
                      <h4 className="text-2xl font-serif font-bold text-gray-900 m-0">Our Vision</h4>
                    </div>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      We envision a society rooted in the principles of "Seva" (Selfless Service), where every individual—regardless of their background—has access to quality education, life-saving healthcare, and a life of dignity. We strive for a future where spiritual enlightenment and material well-being coexist in perfect harmony.
                    </p>
                  </div>

                  <div className="mb-10 group">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-[#C5A059]/10 rounded-full flex items-center justify-center text-[#C5A059]">
                        <Target size={24} />
                      </div>
                      <h4 className="text-2xl font-serif font-bold text-gray-900 m-0">Our Mission</h4>
                    </div>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      Our mission is to execute sustainable grassroots initiatives that tackle poverty and health crises. We are committed to:
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 list-none p-0">
                      <li className="flex items-center gap-3 text-sm font-semibold text-gray-700 bg-[#FAF9F6] p-4 rounded-xl border-l-4 border-[#C5A059]">
                        Providing Vedic & Modern Education
                      </li>
                      <li className="flex items-center gap-3 text-sm font-semibold text-gray-700 bg-[#FAF9F6] p-4 rounded-xl border-l-4 border-[#C5A059]">
                        Healthcare services for rural India
                      </li>
                      <li className="flex items-center gap-3 text-sm font-semibold text-gray-700 bg-[#FAF9F6] p-4 rounded-xl border-l-4 border-[#C5A059]">
                        Empowering women through skill-building
                      </li>
                      <li className="flex items-center gap-3 text-sm font-semibold text-gray-700 bg-[#FAF9F6] p-4 rounded-xl border-l-4 border-[#C5A059]">
                        Ensuring food security for the elderly
                      </li>
                    </ul>
                  </div>

                  <p className="mt-8 bg-[#FAF9F6] p-8 rounded-3xl border border-[#C5A059]/20 italic text-gray-700 text-lg shadow-sm">
                    "At Shivayantra, we believe that true transformation begins when we treat every human being as a manifestation of the divine."
                  </p>

                  {/* Fade effect when collapsed */}
                  {!isExpanded && (
                    <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-white via-white/80 to-transparent"></div>
                  )}
                </div>

                {/* TOGGLE BUTTON */}
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="mt-10 flex items-center gap-3 text-[#C5A059] font-bold hover:text-[#8E6F3E] transition-all uppercase tracking-[0.2em] text-xs group"
                >
                  <div className="w-8 h-8 rounded-full border border-[#C5A059] flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-white transition-colors">
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                  {isExpanded ? "Minimize Detail" : "Discover Our Strategic Path"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <TrusteeSection />

    </>
  )
}

export default AboutPage








