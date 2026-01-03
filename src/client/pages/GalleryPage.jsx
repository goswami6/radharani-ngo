import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Play, X, Sparkles, Maximize2, Film, Download, ArrowRight, Layers, Camera } from 'lucide-react';

const GalleryPage = () => {
  const [filter, setFilter] = useState('all');
  const [selectedMedia, setSelectedMedia] = useState(null);
  const { scrollY } = useScroll();
  
  // Parallax for a "Spiritual Float" effect
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  const galleryData = [
    { id: 1, type: 'image', category: 'Utsav', url: 'https://images.unsplash.com/photo-1544717297-fa95b3ee51f3?q=80&w=2070', title: 'Radhashtami Celebrations', size: 'tall' },
    { id: 2, type: 'video', category: 'Seva', url: 'https://www.w3schools.com/html/mov_bbb.mp4', thumb: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2069', title: 'Gau Seva Chronicles', size: 'wide' },
    { id: 3, type: 'image', category: 'Impact', url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070', title: 'Vedic Vidya Project', size: 'normal' },
    { id: 4, type: 'video', category: 'Utsav', url: 'https://www.w3schools.com/html/movie.mp4', thumb: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2070', title: 'Sandhya Aarti Live', size: 'normal' },
    { id: 5, type: 'image', category: 'Abhyas', url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070', title: 'Meditation Retreat', size: 'tall' },
    { id: 6, type: 'image', category: 'Seva', url: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=2062', title: 'Health Seva Camp', size: 'wide' },
  ];

  const filteredData = filter === 'all' ? galleryData : galleryData.filter(item => item.type === filter);

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
    exit: { scale: 0.9, opacity: 0 }
  };

  return (
    <div className="min-h-screen bg-[#FCFAF7] selection:bg-[#800000] selection:text-white">
      
      {/* --- BRANDED HERO SECTION --- */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-[#800000]">
        {/* Decorative Mandala/Texture Layer */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/paper-fibers.png')` }} />
        
        <motion.div style={{ y: y1, opacity: heroOpacity }} className="relative z-10 text-center px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.5em] mb-8"
          >
            <Sparkles size={14} /> The Visual Satsang
          </motion.div>
          
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-7xl md:text-[10rem] font-serif font-bold leading-[0.85] text-white tracking-tighter"
          >
            Sacred <br /> 
            <span className="text-[#C5A059] italic ml-12">Visions.</span>
          </motion.h1>
        </motion.div>

        {/* Branded Ambient Glow */}
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#C5A059]/20 rounded-full blur-[120px]" />
      </section>

      {/* --- STICKY NAV (Maroon Accents) --- */}
      <nav className="sticky top-0 z-50 py-8 backdrop-blur-2xl border-b border-[#800000]/5 bg-[#FCFAF7]/90">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex bg-slate-100 p-1.5 rounded-2xl">
                {['all', 'image', 'video'].map((t) => (
                    <button
                        key={t}
                        onClick={() => setFilter(t)}
                        className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${filter === t ? 'bg-[#800000] text-white shadow-lg shadow-maroon/20' : 'text-slate-400 hover:text-[#800000]'}`}
                    >
                        {t === 'all' ? 'All Archives' : t + 's'}
                    </button>
                ))}
            </div>
            <div className="flex items-center gap-4 text-[10px] font-bold text-[#800000]/40 uppercase tracking-widest">
                <Layers size={14} />
                <span>Collection {filteredData.length}</span>
            </div>
        </div>
      </nav>

      {/* --- BENTO GRID COLLECTION --- */}
      <section className="max-w-[1500px] mx-auto px-6 py-24">
        <motion.div 
          layout
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[350px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredData.map((item) => (
              <motion.div
                layout
                key={item.id}
                variants={itemVariants}
                className={`relative group rounded-[2.5rem] overflow-hidden cursor-pointer bg-white shadow-2xl shadow-slate-200 border border-slate-100
                    ${item.size === 'tall' ? 'md:row-span-2' : ''}
                    ${item.size === 'wide' ? 'lg:col-span-2' : ''}
                `}
                onClick={() => setSelectedMedia(item)}
              >
                {/* Image Layer */}
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1, ease: "circOut" }}
                  src={item.type === 'video' ? item.thumb : item.url} 
                  className="w-full h-full object-cover transition-all duration-700"
                />

                {/* Branded Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#800000] via-[#800000]/20 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-500" />
                
                {/* Content Overlay */}
                <div className="absolute inset-0 p-10 flex flex-col justify-end opacity-0 group-hover:opacity-100 translate-y-8 group-hover:translate-y-0 transition-all duration-500">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-4 py-1.5 bg-[#C5A059] text-[#800000] text-[9px] font-black uppercase tracking-widest rounded-lg">
                        {item.category}
                    </span>
                    {item.type === 'video' ? <Film size={16} className="text-[#C5A059]" /> : <Camera size={16} className="text-[#C5A059]" />}
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-white leading-tight">{item.title}</h3>
                  <div className="mt-6 flex items-center gap-2 text-[#C5A059] text-[10px] font-bold uppercase tracking-widest">
                    View Moment <ArrowRight size={14} />
                  </div>
                </div>

                {/* Video Play Indicator (Fixed position when not hovered) */}
                {item.type === 'video' && (
                  <div className="absolute top-8 right-8 w-12 h-12 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center text-[#800000] group-hover:scale-0 transition-transform shadow-xl">
                    <Play fill="currentColor" size={18} />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* --- CINEMATIC LIGHTBOX --- */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#800000]/98 backdrop-blur-3xl p-6"
          >
            <motion.button 
              whileHover={{ rotate: 90, scale: 1.1 }}
              onClick={() => setSelectedMedia(null)}
              className="absolute top-10 right-10 text-[#C5A059] hover:text-white z-[110]"
            >
              <X size={44} strokeWidth={1.5} />
            </motion.button>

            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Media Stage */}
                <motion.div 
                    initial={{ y: 50, opacity: 0, scale: 0.95 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    className="lg:col-span-8 rounded-[3rem] overflow-hidden shadow-2xl bg-black border border-white/10"
                >
                    {selectedMedia.type === 'video' ? (
                        <video controls autoPlay className="w-full aspect-video">
                            <source src={selectedMedia.url} type="video/mp4" />
                        </video>
                    ) : (
                        <img src={selectedMedia.url} className="w-full h-auto object-contain max-h-[75vh]" alt="" />
                    )}
                </motion.div>

                {/* Branded Sidebar Content */}
                <div className="lg:col-span-4 space-y-10">
                    <div className="space-y-4">
                        <div className="inline-block px-4 py-1 border border-[#C5A059]/30 text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.3em] rounded-full">
                          {selectedMedia.category} Archive
                        </div>
                        <h2 className="text-5xl font-serif font-bold text-white leading-tight">{selectedMedia.title}</h2>
                    </div>
                    
                    <div className="h-px w-20 bg-[#C5A059]" />

                    <p className="text-white/60 font-light leading-relaxed text-lg">
                        Captured during the sacred proceedings at the Shivayantra Sanctuary. Every moment is a step toward the eternal.
                    </p>

                    <div className="grid grid-cols-1 gap-4 pt-6">
                        <button className="w-full py-5 bg-[#C5A059] text-[#800000] font-black uppercase text-[11px] tracking-[0.2em] rounded-2xl flex items-center justify-center gap-3 hover:bg-white transition-all shadow-xl shadow-yellow-500/10">
                            <Download size={18} /> Download Asset
                        </button>
                        <button className="w-full py-5 border border-white/20 text-white font-black uppercase text-[11px] tracking-[0.2em] rounded-2xl flex items-center justify-center gap-3 hover:bg-white/10 transition-all">
                            Spread the Grace <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default GalleryPage;