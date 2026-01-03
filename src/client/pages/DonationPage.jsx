import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Building2, Phone, Heart, ArrowRight, ShieldCheck, Sparkles, QrCode, Landmark, ScrollText } from 'lucide-react';
import DonateSection from '../components/DonateSection';

const DonationPage = () => {
  const [formData, setFormData] = useState({ name: '', hometown: '', phone: '', selectedTier: null });

  const donationTiers = [
    { id: 1, label: "City Member", amount: "₹ 10,000", desc: "Support local community outreach" },
    { id: 3, label: "Lifetime Donor", amount: "₹ 1,00,000", popular: true, desc: "Your name etched in the foundation" },
    { id: 7, label: "Golden Patron", amount: "₹ 25,00,000", desc: "Complete sponsorship of a temple wing" },
    { id: 10, label: "One Brick", amount: "₹ 100", desc: "Foundation of the future" },
    { id: 11, label: "Shiladan", amount: "₹ 500", desc: "Consecrated stone contribution" },
    { id: 12, label: "Vriksha Seva", amount: "₹ 1,000", desc: "Planting the seeds of tomorrow" },
  ];

  const selectedTierData = donationTiers.find(t => t.id === formData.selectedTier);

  return (
   <>
    <div className="min-h-screen bg-[#FCFAF7] selection:bg-[#800000] selection:text-white">
      
      {/* --- HERO HEADER: MAROON SPLIT --- */}
      <section className="relative h-[80vh] bg-[#800000] overflow-hidden flex items-center">
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/paper-fibers.png')` }} />
        
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10 flex flex-col md:flex-row justify-between items-end gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.4em] mb-6">
              <Sparkles size={14} /> Sacred Contribution
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-white leading-none">
              The Art of <span className="text-[#C5A059] italic">Seva.</span>
            </h1>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            className="text-white text-sm uppercase tracking-[0.3em] font-light max-w-xs text-right hidden md:block"
          >
            Your support fuels the spiritual flame of Jeevan Jyot and the sanctity of the Narmada.
          </motion.p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 -mt-20 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* --- LEFT SIDE: THE COMMITMENT FORM --- */}
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Identity Card */}
            <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-maroon/5 border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/5 rounded-bl-full" />
                
                <h3 className="text-[11px] font-black text-[#800000] uppercase tracking-[0.3em] mb-10 flex items-center gap-3">
                    <User size={18} className="text-[#C5A059]" /> Donor's Identity
                </h3>

                <div className="space-y-8">
                    <div className="relative border-b border-slate-100 pb-2 group">
                        <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Divine Name</label>
                        <input type="text" placeholder="Your Full Name" className="w-full bg-transparent text-xl font-serif font-bold outline-none placeholder:text-slate-200" />
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        <div className="relative border-b border-slate-100 pb-2">
                            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Hometown</label>
                            <input type="text" placeholder="Varanasi" className="w-full bg-transparent text-lg font-serif font-bold outline-none placeholder:text-slate-200" />
                        </div>
                        <div className="relative border-b border-slate-100 pb-2">
                            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Mobile</label>
                            <input type="text" placeholder="+91" className="w-full bg-transparent text-lg font-serif font-bold outline-none placeholder:text-slate-200" />
                        </div>
                    </div>
                </div>
            </div>

            {/* UPI Section: Branded Dark Mode */}
            <div className="bg-[#1A0000] p-10 rounded-[3.5rem] text-white shadow-3xl relative overflow-hidden">
                <div className="absolute -right-10 -bottom-10 opacity-10">
                    <QrCode size={200} strokeWidth={1} />
                </div>
                
                <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-2xl bg-[#C5A059] flex items-center justify-center text-[#800000]">
                            <Landmark size={24} />
                        </div>
                        <div>
                            <h4 className="font-serif text-2xl font-bold">Instant Seva</h4>
                            <p className="text-[#C5A059] text-[9px] font-bold uppercase tracking-widest">Secure UPI Transfer</p>
                        </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md mb-8">
                        <p className="text-[10px] text-white/40 uppercase tracking-widest mb-2">Merchant UPI ID</p>
                        <div className="flex items-center justify-between">
                            <span className="text-2xl font-serif font-bold tracking-tight text-[#C5A059]">jjct3040@sbi</span>
                            <button className="text-[9px] font-bold bg-white/10 px-4 py-2 rounded-lg hover:bg-[#C5A059] hover:text-[#800000] transition-colors">COPY</button>
                        </div>
                    </div>

                    <div className="flex gap-4 p-5 bg-[#C5A059]/5 rounded-2xl border border-[#C5A059]/20">
                        <ShieldCheck className="text-[#C5A059] shrink-0" size={20} />
                        <p className="text-[10px] text-white/60 leading-relaxed uppercase tracking-wider">
                            Verified Spiritual Trust. Your donation is eligible for <span className="text-[#C5A059] font-bold">80G Tax Exemption</span>.
                        </p>
                    </div>
                </div>
            </div>
          </motion.div>

          {/* --- RIGHT SIDE: THE SEVA GRID --- */}
          <motion.div 
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7 z-10"
          >
            <div className="bg-white p-12 rounded-[4rem] shadow-2xl shadow-slate-200/60 border border-slate-50">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-4">
                <div>
                  <h3 className="text-4xl font-serif font-bold text-[#800000]">Seva Tiers</h3>
                  <p className="text-slate-400 text-xs mt-2 font-bold uppercase tracking-[0.2em]">How would you like to contribute?</p>
                </div>
                <div className="px-6 py-2 bg-[#FCFAF7] border border-[#C5A059]/30 rounded-full flex items-center gap-3">
                    <Heart className="text-[#C5A059] fill-[#C5A059]" size={16} />
                    <span className="text-[10px] font-black text-[#800000] uppercase tracking-widest">Foundation Legacy</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {donationTiers.map((tier) => (
                  <motion.label 
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.98 }}
                    key={tier.id}
                    className={`relative p-8 rounded-[2.5rem] border-2 transition-all cursor-pointer group ${
                      formData.selectedTier === tier.id 
                      ? "border-[#800000] bg-[#800000] text-white shadow-2xl shadow-maroon/20" 
                      : "border-slate-100 bg-[#FCFAF7] hover:border-[#C5A059]"
                    }`}
                  >
                    <input 
                      type="radio" name="donationTier" className="hidden" 
                      onChange={() => setFormData({...formData, selectedTier: tier.id})}
                    />
                    
                    <div className="flex flex-col h-full justify-between gap-4">
                        <div className="flex justify-between items-start">
                            <span className={`text-2xl font-serif font-bold ${formData.selectedTier === tier.id ? "text-[#C5A059]" : "text-[#800000]"}`}>
                                {tier.label}
                            </span>
                            {tier.popular && (
                                <span className="bg-[#C5A059] text-[#800000] text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Popular Choice</span>
                            )}
                        </div>
                        <p className={`text-[10px] leading-relaxed ${formData.selectedTier === tier.id ? "text-white/60" : "text-slate-400"}`}>
                            {tier.desc}
                        </p>
                        <div className="pt-4 flex items-center justify-between border-t border-current/10">
                            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Contribution</span>
                            <span className="text-xl font-bold tracking-tight">{tier.amount}</span>
                        </div>
                    </div>
                  </motion.label>
                ))}
              </div>

              {/* Total Summary & Action */}
              <div className="mt-16 space-y-8">
                <AnimatePresence>
                    {selectedTierData && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="p-8 rounded-[2rem] bg-[#800000]/5 border-2 border-dashed border-[#800000]/20 flex items-center justify-between"
                    >
                        <div className="flex items-center gap-4 text-[#800000]">
                            <ScrollText size={24} />
                            <div>
                                <p className="text-[9px] font-black uppercase tracking-widest opacity-60">Confirmed Seva</p>
                                <p className="text-xl font-serif font-bold">{selectedTierData.label}</p>
                            </div>
                        </div>
                        <p className="text-3xl font-serif font-bold text-[#800000]">{selectedTierData.amount}</p>
                    </motion.div>
                    )}
                </AnimatePresence>

                <button className="w-full bg-[#800000] hover:bg-[#C5A059] text-white py-8 rounded-[2.5rem] font-bold text-[11px] uppercase tracking-[0.5em] flex items-center justify-center gap-4 transition-all duration-500 shadow-3xl hover:shadow-[#C5A059]/40 group">
                  Submit Contribution <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* --- REASSURANCE FOOTER --- */}
      <footer className="max-w-7xl mx-auto px-6 pb-24 border-t border-slate-200 pt-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
            {[
                { icon: <ShieldCheck />, title: "80G Compliant", desc: "Every donation is tax deductible" },
                { icon: <Landmark />, title: "Direct Transfer", desc: "No middleman, directly to Ashram" },
                { icon: <Sparkles />, title: "Daily Prayers", desc: "Sankalpa done in your name" },
                { icon: <Heart />, title: "Pure Seva", desc: "100% utilized for Ashram maintenance" }
            ].map((item, i) => (
                <div key={i} className="space-y-4 group">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#C5A059] shadow-xl group-hover:bg-[#800000] group-hover:text-white transition-all mx-auto md:mx-0">
                        {item.icon}
                    </div>
                    <h5 className="font-serif font-bold text-xl text-[#800000]">{item.title}</h5>
                    <p className="text-slate-400 text-xs leading-relaxed uppercase tracking-widest">{item.desc}</p>
                </div>
            ))}
        </div>
      </footer>
    </div>
    <DonateSection />
   
   </>
  );
};

export default DonationPage;