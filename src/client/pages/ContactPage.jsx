import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Sparkles, Navigation, Compass, ArrowRight, ShieldCheck, Globe } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Support',
    message: ''
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submission:", formData);
    alert("Pranam. Your message has been received.");
  };

  return (
    <div className="min-h-screen bg-[#FCFAF7] overflow-x-hidden">
      
      {/* --- HYPER-MODERN HERO --- */}
      <section className="relative pt-48 pb-32 bg-[#800000] flex items-center justify-center">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#C5A059] rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"
        />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.4em] mb-12 backdrop-blur-xl"
          >
            <Sparkles size={12} className="animate-pulse" />
            Universal Portal
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-7xl md:text-[10rem] font-serif font-bold text-white leading-none tracking-tighter"
          >
            Connect <br />
            <span className="text-[#C5A059] italic ml-4 md:ml-20">Hearts.</span>
          </motion.h1>
        </div>
      </section>

      {/* --- FLOATING INTERACTIVE SECTION --- */}
      <section className="relative -mt-24 px-6 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* LEFT: THE INTERACTIVE BENTO FORM */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-8 bg-white rounded-[4rem] p-8 md:p-16 shadow-[0_40px_100px_-20px_rgba(128,0,0,0.1)] border border-slate-100"
            >
              <motion.div variants={itemVariants} className="mb-16">
                <h2 className="text-4xl font-serif font-bold text-[#1A1A1A] mb-4">Send a Message</h2>
                <p className="text-slate-400 font-light text-lg">Your inquiry will be directed to our dedicated Seva coordinators.</p>
              </motion.div>

              <form onSubmit={handleSubmit} className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <motion.div variants={itemVariants} className="relative group">
                    <label className="text-[10px] font-bold text-[#800000] uppercase tracking-widest absolute -top-6 left-0">Your Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-transparent border-b border-slate-200 py-4 focus:outline-none focus:border-[#C5A059] transition-all text-xl font-light" 
                      placeholder="Pranam, I am..." 
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </motion.div>
                  <motion.div variants={itemVariants} className="relative group">
                    <label className="text-[10px] font-bold text-[#800000] uppercase tracking-widest absolute -top-6 left-0">Email Address</label>
                    <input 
                      required
                      type="email" 
                      className="w-full bg-transparent border-b border-slate-200 py-4 focus:outline-none focus:border-[#C5A059] transition-all text-xl font-light" 
                      placeholder="reachme@example.com" 
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </motion.div>
                </div>

                <motion.div variants={itemVariants} className="space-y-6">
                  <label className="text-[10px] font-bold text-[#800000] uppercase tracking-widest">Select Intention</label>
                  <div className="flex flex-wrap gap-3">
                    {['Donation', 'Volunteering', 'Visit', 'Inquiry'].map((type) => (
                      <button 
                        key={type}
                        type="button"
                        onClick={() => setFormData({...formData, subject: type})}
                        className={`px-8 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all border ${formData.subject === type ? 'bg-[#800000] text-white border-[#800000] shadow-lg' : 'bg-slate-50 border-slate-100 text-slate-400 hover:bg-white hover:border-[#C5A059]'}`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="relative group">
                  <label className="text-[10px] font-bold text-[#800000] uppercase tracking-widest absolute -top-6 left-0">Message</label>
                  <textarea 
                    required
                    rows="4" 
                    className="w-full bg-transparent border-b border-slate-200 py-4 focus:outline-none focus:border-[#C5A059] transition-all text-xl font-light resize-none" 
                    placeholder="How can we walk this path together?"
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </motion.div>

                <motion.button
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="bg-[#C5A059] text-[#800000] w-full md:w-auto px-16 py-6 rounded-3xl font-black uppercase text-[12px] tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-[#800000] hover:text-white transition-all duration-500 shadow-xl shadow-yellow-500/20"
                >
                  Submit Inquiry <Send size={18} />
                </motion.button>
              </form>
            </motion.div>

            {/* RIGHT: THE QUICK CARDS */}
            <div className="lg:col-span-4 space-y-8">
              <motion.div 
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                className="bg-[#800000] rounded-[3rem] p-10 text-white relative overflow-hidden group h-full flex flex-col justify-between"
              >
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8">
                    <Compass size={32} className="text-[#C5A059]" />
                  </div>
                  <h3 className="text-3xl font-serif font-bold mb-4">Visit the <br /> Sanctuary</h3>
                  <p className="text-white/60 font-light leading-relaxed mb-8">
                    Our ashram is nestled in the spiritual heartland of Uttar Pradesh. Visitors welcome with prior notice.
                  </p>
                </div>

                <div className="space-y-6 relative z-10">
                   <a href="tel:+9100000000" className="flex items-center gap-4 text-sm hover:text-[#C5A059] transition-colors">
                      <div className="w-10 h-10 rounded-full bg-[#C5A059]/20 flex items-center justify-center">
                        <Phone size={16} className="text-[#C5A059]" />
                      </div>
                      +91 00000 00000
                   </a>
                   <a href="mailto:shreeradharanicharitablefoundation.com" className="flex items-center gap-4 text-sm hover:text-[#C5A059] transition-colors">
                      <div className="w-10 h-10 rounded-full bg-[#C5A059]/20 flex items-center justify-center">
                        <Mail size={16} className="text-[#C5A059]" />
                      </div>
                      shreeradharanicharitablefoundation.com
                   </a>
                </div>
                <div className="absolute -bottom-20 -right-20 w-64 h-64 border-[1px] border-white/5 rounded-full scale-150 group-hover:scale-[1.7] transition-transform duration-1000" />
              </motion.div>

              {/* FIXED ERROR HERE: Changed motion.a closure and added missing href if needed */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl flex items-center gap-6"
              >
                <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A1A1A]">Official NGO</h4>
                  <p className="text-xs text-slate-400">Reg: 80G / 12A Certified</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CINEMATIC LOCATION --- */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[600px]">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-[#1A1A1A] rounded-[4rem] p-12 flex flex-col justify-center relative overflow-hidden group"
          >
            <Navigation className="text-[#C5A059] mb-8" size={48} />
            <h3 className="text-4xl font-serif font-bold text-white mb-6 leading-tight">Finding Your <br /> Way to Grace.</h3>
            <p className="text-white/40 font-light mb-12">Vill Chankauli, Post Karmahi, Maharajganj, UP-273163</p>
            
            <motion.a 
              href="https://maps.google.com"
              target="_blank"
              whileHover={{ x: 10 }}
              className="inline-flex items-center gap-4 text-[#C5A059] uppercase text-[10px] font-black tracking-widest cursor-pointer"
            >
              Get Directions <ArrowRight size={14} />
            </motion.a>
            
            <Globe className="absolute -bottom-24 -right-24 text-white/5 w-96 h-96 group-hover:rotate-45 transition-transform duration-[3s]" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="rounded-[4rem] overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000 border-8 border-white"
          >
            <iframe
              title="Shivayantra Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.66444007624!2d83.746!3d27.151!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDA5JzAzLjYiTiA4M8KwNDQnNDUuNiJF!5e0!3m2!1sen!2sin!4v1625000000000!5m2!1sen!2sin"
              className="w-full h-full"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </motion.div>
        </div>
      </section>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default ContactPage;