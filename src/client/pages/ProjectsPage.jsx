import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, BookOpen, Utensils, Stethoscope, Home, ArrowRight, CheckCircle2, Sparkles, Target, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProjectsPage = () => {
  const projects = [
    {
      id: 1,
      title: "Annapurna Seva",
      subtitle: "Nourishing Souls",
      icon: <Utensils size={28} />,
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000",
      description: "Providing satvic, warm meals daily to the underprivileged along the holy banks of Narmada.",
      impact: "10k+ Meals Monthly",
      metrics: "300+ Daily Beneficiaries",
      progress: 90,
    },
    {
      id: 2,
      title: "Vidya Deep",
      subtitle: "Vedic Education",
      icon: <BookOpen size={28} />,
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000",
      description: "Modern and spiritual education for children, ensuring our heritage thrives in the next generation.",
      impact: "150+ Students",
      metrics: "5 Digital Classrooms",
      progress: 75,
    },
    {
      id: 3,
      title: "Arogya Mission",
      subtitle: "Health & Healing",
      icon: <Stethoscope size={28} />,
      image: "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1000",
      description: "Free medical camps and diagnostic services for rural families with no access to hospitals.",
      impact: "2500+ Treated",
      metrics: "Weekly Medical Camps",
      progress: 100,
    },
    {
      id: 4,
      title: "Ashram Uthaan",
      subtitle: "Sacred Restoration",
      icon: <Home size={28} />,
      image: "https://images.unsplash.com/photo-1528319725582-ddc096101511?q=80&w=1000",
      description: "Expanding meditation halls and elderly care quarters to create a sanctuary for seekers.",
      impact: "80% Completed",
      metrics: "50+ Resident Capacity",
      progress: 80,
    }
  ];

  return (
    <div className="min-h-screen bg-[#FCFAF7] selection:bg-[#800000] selection:text-white">
      
      {/* --- SACRED HERO SECTION --- */}
      <section className="relative pt-40 pb-32 bg-[#800000] overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.05 }}
          className="absolute inset-0 pointer-events-none" 
          style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/paper-fibers.png")` }} 
        />
        
        {/* Golden Radiance */}
        <motion.div 
          animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[#C5A059] rounded-full blur-[160px] opacity-10" 
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-end justify-between gap-12">
            <div className="max-w-4xl">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 border border-white/20 text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.4em] mb-8 backdrop-blur-md"
              >
                <Sparkles size={14} className="animate-pulse" />
                Dharma in Action
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-6xl md:text-9xl font-serif font-bold text-white leading-[0.85] tracking-tighter"
              >
                Missions of <br />
                <span className="text-[#C5A059] italic">Compassion.</span>
              </motion.h1>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white/5 backdrop-blur-2xl p-10 rounded-[3rem] border border-white/10 hidden xl:block"
            >
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-[#C5A059] rounded-2xl flex items-center justify-center text-[#800000] shadow-2xl shadow-yellow-500/20">
                  <Users size={32} />
                </div>
                <div>
                  <p className="text-[#C5A059] text-[10px] font-bold uppercase tracking-widest mb-1">Global Impact</p>
                  <p className="text-4xl font-serif font-bold text-white leading-none">50k+ Lives</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- PROJECTS BENTO GRID --- */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-20">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center group`}
            >
              {/* Media Block */}
              <div className="w-full lg:w-1/2 relative">
                <div className="relative h-[500px] rounded-[4rem] overflow-hidden shadow-2xl shadow-maroon/10">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 1.5 }}
                    src={project.image} 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#800000]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </div>
                {/* Floating Icon Card */}
                <motion.div 
                  initial={{ rotate: 0 }}
                  whileInView={{ rotate: index % 2 === 0 ? 6 : -6 }}
                  className="absolute -bottom-8 -right-8 lg:right-auto lg:-left-8 bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-100 z-20 hidden md:block"
                >
                  <div className="text-[#800000] bg-[#C5A059]/10 p-4 rounded-2xl">
                    {project.icon}
                  </div>
                </motion.div>
              </div>

              {/* Content Block */}
              <div className="w-full lg:w-1/2 space-y-8">
                <div>
                  <div className="flex items-center gap-3 mb-4 text-[#C5A059]">
                    <Target size={18} />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em]">{project.subtitle}</span>
                  </div>
                  <h3 className="text-5xl md:text-6xl font-serif font-bold text-[#1A1A1A] tracking-tighter mb-6">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 text-xl font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Progress Visual */}
                <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#800000]">Mission Completion</span>
                    <span className="text-2xl font-serif font-bold text-[#C5A059]">{project.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${project.progress}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-[#800000] to-[#C5A059]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-8">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-50 rounded-lg text-green-600">
                        <CheckCircle2 size={16} />
                      </div>
                      <span className="text-xs font-bold text-slate-700">{project.metrics}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-[#800000]/5 rounded-lg text-[#800000]">
                        <Heart size={16} />
                      </div>
                      <span className="text-xs font-bold text-slate-700">{project.impact}</span>
                    </div>
                  </div>
                </div>

                <Link 
                  to="/donation" 
                  className="inline-flex items-center gap-4 text-[#800000] font-black text-[10px] uppercase tracking-[0.3em] group/btn"
                >
                  Fuel this Mission 
                  <span className="w-12 h-12 rounded-full border border-[#800000]/20 flex items-center justify-center group-hover/btn:bg-[#800000] group-hover/btn:text-white transition-all duration-500">
                    <ArrowRight size={16} />
                  </span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- PREMIUM CTA SECTION --- */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <motion.div 
          whileHover={{ scale: 1.01 }}
          className="bg-[#800000] rounded-[5rem] p-16 md:p-32 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/cubes.png")` }} />
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-10 leading-none tracking-tighter">
              Become a Pillar of <span className="text-[#C5A059]">Service.</span>
            </h2>
            <p className="text-white/60 text-xl font-light mb-12 leading-relaxed">
              Our projects grow through the collective devotion of seekers like you. 
              Partner with us to turn vision into reality.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/contact" className="bg-[#C5A059] text-[#800000] px-12 py-6 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-white transition-all shadow-2xl">
                Initiate Collaboration
              </Link>
              <Link to="/donation" className="bg-transparent border border-white/20 text-white px-12 py-6 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-white/10 transition-all">
                Support Anonymously
              </Link>
            </div>
          </div>
          
          {/* Large Abstract Icon Decorations */}
          <Heart className="absolute -bottom-10 -left-10 text-white/5 w-64 h-64 -rotate-12" />
          <Sparkles className="absolute -top-10 -right-10 text-white/5 w-64 h-64 rotate-12" />
        </motion.div>
      </section>

    </div>
  );
};

export default ProjectsPage;