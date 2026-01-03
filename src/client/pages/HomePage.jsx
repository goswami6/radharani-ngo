import React, { useState } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination, Parallax } from "swiper/modules";
import { ArrowRight, Phone, CheckCircle2, Sparkles, Expand, HeartHandshake } from 'lucide-react';
import { Target, Eye, Heart, Shield, ChevronDown, ChevronUp, Star, UserPlus, Quote} from 'lucide-react';
import { History } from 'lucide-react';
import { Camera, Plus,Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "swiper/css/parallax";
import TrusteeSection from '../components/TrusteeSection';
import DonateSection from '../components/DonateSection';


const HomePage = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const slides = [
    {
      id: 1,
      image: "/banner1.png",
    },
    {
      id: 2,
      image: "/banner2.png",
    },
    {
      id: 3,
      image: "/banner3.png",
    },
  ];
  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };
  const images = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop",
      title: "Community Outreach",
      category: "Seva"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=1931&auto=format&fit=crop",
      title: "Education for All",
      category: "Vidya"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=2070&auto=format&fit=crop",
      title: "Healthcare Initiative",
      category: "Arogya"
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=2070&auto=format&fit=crop",
      title: "Spiritual Gathering",
      category: "Satsang"
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=2070&auto=format&fit=crop",
      title: "Food Distribution",
      category: "Annakshetra"
    },
    {
      id: 6,
      url: "https://images.unsplash.com/photo-1542601906990-b4d3fb773b09?q=80&w=2013&auto=format&fit=crop",
      title: "Environmental Care",
      category: "Prakriti"
    },
  ];
  return (
    <>
      <section className="relative w-full bg-black mt-20">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination, Parallax]}
          effect="fade"
          parallax
          speed={1200}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true, dynamicBullets: true }}
          loop
          className="w-full"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              {/* WRAPPER */}
              <div className="relative w-full h-auto sm:h-[65vh] lg:h-[calc(100vh-76px)] bg-black">

                {/* DESKTOP IMAGE */}
                <img
                  src={slide.image}
                  alt=""
                  className="
                  hidden sm:block
                  absolute inset-0
                  w-full h-full
                  object-cover
                "
                />

                {/* MOBILE IMAGE (NO CUT) */}
                <img
                  src={slide.image}
                  alt=""
                  className="
                  sm:hidden
                  w-full h-full
                  object-contain
                "
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* PAGINATION STYLE */}
        <style jsx global>{`
        .swiper-pagination-bullet {
          background: white !important;
          opacity: 0.5;
        }
        .swiper-pagination-bullet-active {
          background: #ea580c !important;
          opacity: 1;
          width: 20px !important;
          border-radius: 10px !important;
        }
      `}</style>
      </section>
      {/* our story */}
      <section id="our-story" className="relative bg-[#FCFAF7] py-24 lg:py-40 overflow-hidden">

        {/* 🎨 ARCHITECTURAL BACKGROUND ELEMENTS */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-[#800000]/[0.02] -skew-x-12 translate-x-20" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute -top-24 -left-24 opacity-[0.03] text-[#800000]"
          >
            <History size={600} strokeWidth={0.5} />
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 xl:gap-32 items-center">

            {/* 🖼️ IMAGE COMPOSITION (The "Vignette" Frame) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="w-full lg:w-5/12 relative"
            >
              <div className="relative aspect-[4/5] max-w-md mx-auto lg:ml-0">

                {/* Gold Geometric Back-Frame */}
                <div className="absolute top-8 -right-8 bottom-8 -left-8 border-2 border-[#C5A059]/30 rounded-[2rem] -z-10 hidden md:block" />

                {/* Main Image with Branded Overlay */}
                <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] shadow-3xl group">
                  <img
                    src="https://t3.ftcdn.net/jpg/06/06/47/44/360_F_606474445_KndjSzp1pWoFZM5Jd0kRY67ilfyZeOst.jpg"
                    alt="Sacred Legacy"
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#800000]/60 via-transparent to-transparent opacity-80" />

                  {/* Floating Image Badge */}
                  <div className="absolute bottom-10 left-10 flex items-center gap-3 text-white">
                    <div className="w-10 h-10 rounded-full bg-[#C5A059] flex items-center justify-center text-[#800000]">
                      <Award size={20} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Authentic Seva</span>
                  </div>
                </div>

                {/* Floating Vertical Label */}
                <div className="absolute top-20 -left-10 hidden xl:flex flex-col items-center gap-4">
                  <span className="[writing-mode:vertical-lr] text-[#800000]/30 text-[9px] font-black uppercase tracking-[0.6em]">
                    SINCE THE BEGINNING
                  </span>
                  <div className="w-[1px] h-20 bg-[#C5A059]/40" />
                </div>

                {/* Counter Card */}
                <motion.div
                  whileHover={{ y: -10 }}
                  className="absolute -bottom-10 -right-6 md:-right-12 bg-white p-10 rounded-[2rem] shadow-2xl border-t-4 border-[#800000] min-w-[240px]"
                >
                  <div className="flex items-center gap-2 text-[#C5A059] mb-4">
                    <Sparkles size={18} />
                    <span className="text-[9px] font-black uppercase tracking-widest">Global Impact</span>
                  </div>
                  <h4 className="text-4xl font-serif font-bold text-[#1a1a1a]">10k<span className="text-[#800000]">+</span></h4>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-2 leading-relaxed">
                    Souls Empowered <br /> Through Collective Grace
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* ✍️ TEXT NARRATIVE */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="w-full lg:w-7/12"
            >
              <div className="max-w-2xl">
                {/* Eyebrow Label */}
                <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-8">
                  <div className="h-[2px] w-12 bg-[#C5A059]" />
                  <span className="text-[#800000] text-xs font-black uppercase tracking-[0.5em]">The Sacred Narrative</span>
                </motion.div>

                {/* Headline */}
                <motion.h2 variants={fadeInUp} className="text-5xl md:text-7xl font-serif font-bold text-[#1a1a1a] leading-[1.1] mb-10">
                  Turning <span className="italic text-[#800000] underline decoration-[#C5A059]/30 underline-offset-8">Compassion</span> <br />
                  Into Divine Action
                </motion.h2>

                {/* Body Text */}
                <motion.div variants={fadeInUp} className="space-y-8 text-slate-600 text-lg font-light leading-relaxed mb-16">
                  <p>
                    At the <span className="font-bold text-[#1a1a1a] border-b border-[#C5A059]">Shree Radharani Charitable Foundation</span>,
                    we believe that service is not a duty, but the highest form of worship. Our story is written in the smiles of the children we educate and the elders we care for.
                  </p>
                  <p className="text-base italic bg-white p-6 rounded-2xl border-l-4 border-[#800000] shadow-sm">
                    "Every grain of food shared, every mind enlightened, brings us closer to the manifestation of the divine within humanity."
                  </p>
                </motion.div>

                {/* Interactive Pillars Grid */}
                <motion.div variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-2 gap-y-8 gap-x-12 mb-16">
                  {["Vedic Wisdom", "Healthcare Seva", "Spiritual Growth", "Annadanam"].map((item, idx) => (
                    <motion.div
                      key={idx}
                      variants={fadeInUp}
                      className="flex items-center gap-5 group cursor-default"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-white shadow-xl flex items-center justify-center text-[#800000] group-hover:bg-[#800000] group-hover:text-white transition-all duration-500 border border-slate-50">
                        <CheckCircle2 size={18} className="group-hover:scale-110 transition-transform" />
                      </div>
                      <span className="text-[11px] font-black text-[#1a1a1a] uppercase tracking-widest">{item}</span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Branded CTA Group */}
                <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-6">
                  <Link
                    to="/about"
                    className="relative group h-16 px-12 bg-[#800000] text-white overflow-hidden rounded-full flex items-center justify-center transition-all duration-500 hover:shadow-2xl hover:shadow-maroon/30"
                  >
                    <span className="relative z-10 flex items-center gap-3 font-black text-[10px] uppercase tracking-[0.3em]">
                      Our Full Story <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" />
                    </span>
                    <div className="absolute inset-0 bg-[#C5A059] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                  </Link>

                  <Link
                    to="/contact"
                    className="h-16 px-12 border-2 border-[#1a1a1a]/10 rounded-full flex items-center justify-center font-black text-[10px] uppercase tracking-[0.3em] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white transition-all duration-500"
                  >
                    <Phone size={16} className="mr-3" /> Get Involved
                  </Link>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
      {/* mission & vision */}
      <section className="bg-[#FCFAF7] py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">

          {/* --- SECTION HEADER --- */}
          <div className="flex flex-col items-center text-center mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-[#800000]/10 bg-[#800000]/5 text-[#800000] text-[10px] font-black uppercase tracking-[0.5em] mb-6"
            >
              <Sparkles size={14} className="text-[#C5A059]" /> Our Purpose & Path
            </motion.div>

            <h2 className="text-5xl md:text-7xl font-serif font-bold text-[#1a1a1a] leading-tight">
              Our <span className="text-[#C5A059] italic">Mission</span> & Vision
            </h2>

            <div className="flex items-center gap-4 mt-8">
              <div className="h-[1px] w-12 bg-[#C5A059]/40" />
              <div className="w-2 h-2 rotate-45 bg-[#800000]" />
              <div className="h-[1px] w-12 bg-[#C5A059]/40" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

            {/* --- LEFT: BRANDED PILLARS --- */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-white p-12 rounded-[3rem] shadow-xl shadow-maroon/5 border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/5 rounded-bl-full" />

                <h4 className="text-xl font-serif font-bold text-[#800000] mb-10 flex items-center gap-3">
                  <Star size={20} className="text-[#C5A059] fill-[#C5A059]" /> Core Values
                </h4>

                <div className="space-y-10">
                  {[
                    { icon: <Heart />, title: "Compassion", desc: "Serving every soul with unconditional empathy.", color: "#800000" },
                    { icon: <Shield />, title: "Integrity", desc: "Transparent and ethical stewardship of seva.", color: "#C5A059" },
                    { icon: <Target />, title: "Action", desc: "Moving beyond words to create measurable impact.", color: "#800000" }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-6 group">
                      <div className="w-14 h-14 shrink-0 rounded-2xl bg-[#FCFAF7] border border-slate-100 flex items-center justify-center text-[#C5A059] group-hover:bg-[#800000] group-hover:text-white transition-all duration-500 shadow-sm">
                        {React.cloneElement(item.icon, { size: 24 })}
                      </div>
                      <div>
                        <p className="text-[10px] text-[#C5A059] font-black uppercase tracking-widest mb-1">{item.title}</p>
                        <p className="text-slate-600 text-sm leading-relaxed font-medium">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Philosophy Card: Dark Maroon Theme */}
              <motion.div
                whileHover={{ y: -10 }}
                className="bg-[#800000] p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden"
              >
                <Quote className="absolute -top-4 -left-4 w-24 h-24 text-white/5 rotate-12" />
                <p className="text-xl font-serif italic leading-relaxed relative z-10 text-white/90">
                  "Realizing the divine within by serving the divine in others."
                </p>
                <div className="mt-8 pt-8 border-t border-white/10">
                  <p className="font-black text-[#C5A059] tracking-[0.3em] text-[10px] uppercase">— Shivayantra Philosophy</p>
                </div>
              </motion.div>
            </div>

            {/* --- RIGHT: STRATEGIC NARRATIVE --- */}
            <div className="lg:col-span-8">
              <div className="max-w-3xl">
                <p className="text-3xl font-serif text-slate-800 leading-[1.3] mb-12">
                  The Shivayantra Foundation bridges
                  <span className="text-[#800000] font-bold italic"> spiritual wisdom </span>
                  and <span className="text-[#C5A059] font-bold"> social welfare</span>, ensuring no soul is left behind in their journey.
                </p>

                {/* Collapsible Content Area */}
                <div className="relative">
                  <motion.div
                    animate={{ height: isExpanded ? 'auto' : '450px' }}
                    className="overflow-hidden relative transition-all duration-700"
                  >
                    {/* Vision Block */}
                    <div className="mb-16">
                      <div className="flex items-center gap-5 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 flex items-center justify-center text-[#C5A059]">
                          <Eye size={24} />
                        </div>
                        <h4 className="text-3xl font-serif font-bold text-[#1a1a1a]">Our Vision</h4>
                      </div>
                      <p className="text-slate-600 leading-relaxed text-lg font-light">
                        We envision a society rooted in the principles of <span className="text-[#800000] font-bold font-serif uppercase tracking-tighter">Seva</span>, where spiritual enlightenment and material well-being coexist. We strive for a future where every individual has access to quality education and life-saving healthcare.
                      </p>
                    </div>

                    {/* Mission Block */}
                    <div className="mb-12">
                      <div className="flex items-center gap-5 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-[#800000]/5 flex items-center justify-center text-[#800000]">
                          <Target size={24} />
                        </div>
                        <h4 className="text-3xl font-serif font-bold text-[#1a1a1a]">Our Mission</h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                        {[
                          "Vedic & Modern Education",
                          "Healthcare for Rural Bharat",
                          "Women Empowerment & Skills",
                          "Annadan for the Elderly"
                        ].map((task, i) => (
                          <div key={i} className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-[#C5A059]/50 transition-colors group">
                            <div className="w-2 h-2 rounded-full bg-[#C5A059] group-hover:scale-150 transition-transform" />
                            <span className="text-xs font-black text-slate-700 uppercase tracking-widest">{task}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Final Quote Block */}
                    <div className="mt-12 p-10 rounded-[2.5rem] bg-[#C5A059]/5 border border-[#C5A059]/20 italic text-slate-800 text-lg shadow-inner">
                      "At Shivayantra, we believe true transformation begins when we treat every human being as a manifestation of the divine."
                    </div>

                    {/* Gradient Fade for Collapsed State */}
                    {!isExpanded && (
                      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-[#FCFAF7] via-[#FCFAF7]/90 to-transparent z-10" />
                    )}
                  </motion.div>

                  {/* --- TOGGLE BUTTON: BRANDED STYLE --- */}
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="mt-8 flex items-center gap-4 text-[#800000] font-black group z-20 relative"
                  >
                    <div className="w-12 h-12 rounded-full border-2 border-[#800000] flex items-center justify-center group-hover:bg-[#800000] group-hover:text-white transition-all duration-500 shadow-lg">
                      {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.3em]">
                      {isExpanded ? "Collapse Details" : "Discover Strategic Path"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrusteeSection />
      {/* gallery section */}
      <section className="bg-[#fff] py-24 lg:py-32 relative overflow-hidden">
        {/* Decorative Brand Text Background */}
        <div className="absolute top-10 left-0 text-[15rem] font-serif font-black text-[#800000]/[0.02] select-none leading-none">
          SEVA
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">

          {/* HEADER AREA */}
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 mb-4"
              >
                <div className="w-10 h-[1px] bg-[#C5A059]" />
                <span className="text-xs font-bold text-[#800000] uppercase tracking-[0.4em]">Our Visual Legacy</span>
              </motion.div>
              <h3 className="text-4xl md:text-6xl font-serif font-bold text-[#1C1917] leading-tight">
                Moments of <span className="text-[#800000] italic">Grace</span> <br />
                Captured in <span className="text-[#C5A059]">Service</span>
              </h3>
            </div>

            <Link
              to="/gallery"
              className="group flex items-center gap-4 text-xs font-bold uppercase tracking-[0.2em] text-gray-500 hover:text-[#800000] transition-all"
            >
              Explore Full Gallery
              <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-[#800000] group-hover:bg-[#800000] group-hover:text-white transition-all">
                <ArrowRight size={16} />
              </div>
            </Link>
          </div>

          {/* GALLERY GRID (Asymmetric Masonry-style) */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {images.map((image, idx) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative group overflow-hidden rounded-xl bg-white shadow-xl shadow-maroon/5 border border-white"
              >
                {/* Image Container */}
                <div className={`${image.size === 'tall' ? 'aspect-[3/4]' : 'aspect-square'} overflow-hidden`}>
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                </div>

                {/* Sophisticated Maroon Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#800000]/90 via-[#800000]/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="inline-block px-3 py-1 bg-[#C5A059] text-white text-[9px] font-bold uppercase tracking-widest mb-3">
                      {image.category}
                    </span>
                    <h4 className="text-white text-2xl font-serif font-bold mb-2">
                      {image.title}
                    </h4>

                    <div className="flex items-center gap-2 text-[#C5A059] text-[10px] font-bold uppercase tracking-widest border-t border-white/20 pt-4 mt-2">
                      <Expand size={12} /> View Impact Details
                    </div>
                  </div>
                </div>

                {/* Subtle Corner Ornament (Brand Touch) */}
                <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-[#C5A059]/0 group-hover:border-[#C5A059]/50 transition-all duration-500" />
              </motion.div>
            ))}
          </div>

          {/* BOTTOM ACTION - Premium Calligraphy Style */}
          <div className="mt-24 text-center">
            <p className="text-[#800000] font-serif italic text-xl mb-8">"Every picture tells a story of a life transformed."</p>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-4 bg-white border border-[#C5A059]/30 text-[#1C1917] px-14 py-5 rounded-sm font-bold text-xs uppercase tracking-[0.3em] hover:bg-[#800000] hover:text-white hover:border-[#800000] transition-all shadow-lg hover:shadow-maroon/20"
            >
              Load More Stories
              <Plus size={16} className="text-[#C5A059]" />
            </Link>
          </div>

        </div>
      </section>

      {/* donation */}
      <DonateSection />

      {/* --- CTA SECTION (The Sangha) --- */}
      <section className="bg-[#FCFAF7] py-24 px-6 relative overflow-hidden">

        {/* 🎨 Artistic Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-[0.03] pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="sangha-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M20 0L23.5 16.5L40 20L23.5 23.5L20 40L16.5 23.5L0 20L16.5 16.5Z" fill="#800000" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#sangha-pattern)" />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-white text-center py-20 px-8 rounded-2xl shadow-2xl shadow-maroon/5 border-t-8 border-[#800000]"
          >
            {/* Subtle Decorative Gold Corners */}
            <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#C5A059]/30 rounded-tl-lg" />
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#C5A059]/30 rounded-br-lg" />

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#800000]/5 border border-[#800000]/10 text-[#800000] text-[10px] font-bold uppercase tracking-[0.3em] mb-8">
              <Sparkles size={14} className="text-[#C5A059]" />
              Be the Change
            </div>

            <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#1C1917] mb-8 leading-tight">
              Join the <span className="text-[#800000] italic">Radharani</span> <br className="hidden md:block" />
              Service <span className="text-[#C5A059]">Sangha</span>
            </h2>

            <p className="text-slate-500 mb-12 max-w-2xl mx-auto text-lg font-light leading-relaxed">
              We are always seeking dedicated volunteers, soulful professionals, and
              compassionate hearts to help expand our ripples of impact.
              Together, let us serve the divine in humanity.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                to="/user/auth"
                className="group relative inline-flex items-center gap-3 bg-[#800000] text-white px-12 py-5 rounded-sm font-bold uppercase text-xs tracking-[0.2em] transition-all hover:bg-[#660000] shadow-xl hover:shadow-maroon/20 active:scale-95 overflow-hidden"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <UserPlus size={18} className="text-[#C5A059]" />
                Become a Member
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-12 py-5 border border-gray-200 text-[#1C1917] rounded-sm font-bold uppercase text-xs tracking-[0.2em] hover:bg-[#FCFAF7] hover:border-[#C5A059] transition-all"
              >
                <HeartHandshake size={18} className="text-[#C5A059]" />
                Volunteer Seva
              </Link>
            </div>

            {/* Impact Text */}
            <div className="mt-12 flex items-center justify-center gap-8 opacity-40 grayscale group-hover:grayscale-0">
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Trusted Community</div>
              <div className="w-1 h-1 bg-[#C5A059] rounded-full" />
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Direct Impact</div>
              <div className="w-1 h-1 bg-[#C5A059] rounded-full" />
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Spiritual Growth</div>
            </div>
          </motion.div>
        </div>
      </section>



    </>
  )
}

export default HomePage














