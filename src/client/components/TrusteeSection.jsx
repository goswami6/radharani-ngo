import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, FileText, Fingerprint, Star, CheckCircle } from 'lucide-react';

export default function TrusteeSection() {
  const credentials = [
    {
      label: "Legal Registration No.",
      value: "202501043000076",
      icon: <FileText size={20} />
    },
    {
      label: "Tax Deduction No. (12A/80G)",
      value: "",
      icon: <Award size={20} />
    },
    {
      label: "Trust PAN",
      value: "ABKTS82242H",
      icon: <Fingerprint size={20} />
    },
    {
      label: "National Status",
      value: "Govt. of India Recognized NGO",
      icon: <ShieldCheck size={20} />
    }
  ];

  return (
    <section className="py-24 bg-[#FCFAF7] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#800000]/[0.02] -skew-x-12 translate-x-20" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-xs font-bold text-[#C5A059] uppercase tracking-[0.4em] mb-4"
            >
              Legitimacy & Governance
            </motion.h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#1C1917]">
              Guided by <span className="text-[#800000] italic">Truth</span> & Transparency
            </h3>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-[#C5A059]/20 shadow-sm">
            <CheckCircle className="text-[#C5A059]" size={16} />
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Fully Compliant NGO</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl shadow-maroon/5 overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-12">

            {/* LEFT: CHAIRMAN PROFILE (Maroon Theme) */}
            <div className="lg:col-span-4 bg-[#800000] p-12 flex flex-col items-center text-center relative overflow-hidden">
              {/* Subtle Pattern Overlay */}
              <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />
              
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                className="relative mb-8"
              >
                <div className="absolute inset-0 bg-[#C5A059] rounded-full blur-2xl opacity-30 animate-pulse"></div>
                <img
                  src="/chairman.jpg" // Replace with actual image
                  alt="Chairman"
                  className="relative w-48 h-48 rounded-full object-cover border-4 border-[#C5A059]/30 shadow-2xl p-1 bg-white"
                />
              </motion.div>

              <h4 className="text-2xl font-serif font-bold text-white mb-2">Govind Gupta</h4>
              <p className="text-[#C5A059] font-bold uppercase tracking-[0.2em] text-[10px] mb-6">
                Honorable Chairman
              </p>
              
              <div className="w-12 h-[1px] bg-[#C5A059]/50 mb-6" />
              
              <p className="text-white/70 text-sm italic leading-relaxed font-light">
                "Our foundation is built on the pillars of spiritual integrity and unwavering commitment to the underprivileged."
              </p>

              <div className="mt-8 flex gap-1.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={10} className="text-[#C5A059] fill-[#C5A059]" />
                ))}
              </div>
            </div>

            {/* RIGHT: TRUST DETAILS */}
            <div className="lg:col-span-8 p-10 md:p-16 bg-white">
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                   <div className="w-8 h-8 bg-[#800000]/5 rounded flex items-center justify-center">
                      <img src="/logo.png" className="w-5 h-5 object-contain" alt="mini-logo" />
                   </div>
                   <h2 className="text-2xl font-serif font-bold text-[#1C1917]">
                     Shree Radharani <span className="text-[#C5A059]">Foundation</span>
                   </h2>
                </div>
                <p className="text-slate-500 text-lg font-light leading-relaxed max-w-2xl">
                  Registered under the Ministry of Corporate Affairs, Govt. of India. We follow a strict audit process to ensure every contribution reaches those in need.
                </p>
              </div>

              {/* CREDENTIALS GRID */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {credentials.map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5 }}
                    className="flex items-center gap-5 p-5 rounded-xl bg-[#FAF9F6] border border-gray-100 transition-all group hover:bg-white hover:shadow-lg hover:border-[#C5A059]/20"
                  >
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-[#800000] shadow-sm group-hover:bg-[#800000] group-hover:text-white transition-colors duration-300">
                      {item.icon}
                    </div>

                    <div className="min-w-0">
                      <p className="text-[9px] font-black text-[#C5A059] uppercase tracking-widest mb-1">
                        {item.label}
                      </p>
                      <p className="text-[#1C1917] font-mono text-sm tracking-tight break-all">
                        {item.value}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* COMPLIANCE FOOTER */}
              <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Digital Verification:</span>
                  <div className="flex gap-2">
                    <div className="px-3 py-1 bg-gray-100 rounded text-[9px] font-bold text-gray-600">80G CERTIFIED</div>
                    <div className="px-3 py-1 bg-gray-100 rounded text-[9px] font-bold text-gray-600">12A REGISTERED</div>
                    <div className="px-3 py-1 bg-gray-100 rounded text-[9px] font-bold text-gray-600">CSR COMPLIANT</div>
                  </div>
                </div>
                <p className="text-xs font-medium text-slate-400 italic">
                  Ethics in Action.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}