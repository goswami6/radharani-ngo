import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Landmark, ShieldCheck, Sparkles, QrCode, Smartphone, Heart, ArrowRight } from 'lucide-react';

export default function DonateSection() {
  const [copied, setCopied] = useState(false);
  const [activeId, setActiveId] = useState(null);

  const bankDetails = {
    bankName: " ",
    branch: " ",
    ifsc: " ",
    accName: " ", // Updated name
    accNumber: " ",
    upiId: " "
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setActiveId(id);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setActiveId(null);
    }, 2000);
  };

  return (
    <section id="donation" className="relative py-24 lg:py-32 bg-[#FCFAF7] overflow-hidden">
      
      {/* 🎨 Spiritual Background Accents */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#800000]/[0.03] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#C5A059]/[0.05] rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HEADER */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#800000]/5 border border-[#800000]/10 text-[#800000] text-[10px] font-bold uppercase tracking-[0.3em] mb-6"
          >
            <Sparkles size={14} className="text-[#C5A059]" />
            Sacred Contribution
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#1C1917] mb-6 leading-tight">
            Share Your <span className="text-[#800000] italic">Grace</span> through <span className="text-[#C5A059]">Seva</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Your "Annadanam" and support enable us to serve the divine in every soul. 
            Every contribution is a step towards a more compassionate world.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN 1: BANK TRANSFER (The Legal Pillar) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-7 bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-maroon/5 border border-gray-100"
          >
            <div className="flex items-center gap-5 mb-10 pb-6 border-b border-gray-50">
              <div className="bg-[#800000] p-4 rounded-2xl text-[#C5A059] shadow-lg shadow-maroon/20">
                <Landmark size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-[#1C1917]">Bank Transfer</h3>
                <p className="text-[10px] text-[#C5A059] font-bold uppercase tracking-[0.2em] mt-1">Direct NEFT / IMPS / RTGS</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: "Beneficiary Name", value: bankDetails.accName, id: 'name', full: true },
                { label: "Account Number", value: bankDetails.accNumber, canCopy: true, id: 'acc' },
                { label: "IFSC Code", value: bankDetails.ifsc, canCopy: true, id: 'ifsc' },
                { label: "Bank Name", value: bankDetails.bankName, id: 'bank' },
                { label: "Branch", value: bankDetails.branch, id: 'branch' },
              ].map((item, i) => (
                <div key={i} className={`${item.full ? 'md:col-span-2' : ''} p-5 rounded-xl bg-[#FAF9F6] border border-transparent hover:border-[#C5A059]/30 transition-all group relative`}>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">{item.label}</p>
                  <p className="text-[#1C1917] font-bold font-mono text-sm tracking-tight">{item.value}</p>
                  
                  {item.canCopy && (
                    <button 
                      onClick={() => copyToClipboard(item.value, item.id)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 bg-white shadow-sm border border-gray-100 rounded-lg text-[#800000] hover:bg-[#800000] hover:text-white transition-all"
                    >
                      {copied && activeId === item.id ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  )}
                </div>
              ))}
            </div>
            
            <div className="mt-8 flex items-center gap-3 px-6 py-4 bg-[#800000]/5 rounded-2xl">
              <ShieldCheck size={20} className="text-[#800000]" />
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                Verified Official Account of Shree Radharani Charitable Foundation
              </p>
            </div>
          </motion.div>

          {/* COLUMN 2: QR SCANNER (The Modern Path) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="bg-[#800000] rounded-3xl p-10 shadow-2xl relative overflow-hidden group">
              {/* Decorative Circle */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full" />
              
              <div className="relative z-10 flex flex-col items-center">
                <div className="text-[#C5A059] mb-6 flex flex-col items-center gap-2">
                  <QrCode size={40} strokeWidth={1.5} />
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/80">Scan to Contribute</span>
                </div>

                {/* THE QR CODE BOX */}
                <div className="relative p-2 bg-white rounded-2xl shadow-2xl mb-8 group-hover:scale-[1.02] transition-transform duration-500">
                  <img 
                    src="uploaded:WhatsApp Image 2026-01-03 at 12.44.09 PM.jpeg-10f5107e-9779-4cca-90ad-5b6725aa9bdb" 
                    alt="Official UPI QR" 
                    className="w-full h-auto max-w-[240px] rounded-lg"
                  />
                  {/* Scanner corner markers */}
                  <div className="absolute -top-2 -left-2 w-8 h-8 border-t-4 border-l-4 border-[#C5A059] rounded-tl-lg" />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-4 border-r-4 border-[#C5A059] rounded-br-lg" />
                </div>

                <div className="w-full bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-4 flex items-center justify-between">
                   <div className="min-w-0">
                     <p className="text-[8px] font-bold text-[#C5A059] uppercase tracking-widest mb-1">Official UPI ID</p>
                     <p className="text-white font-mono text-xs truncate">{bankDetails.upiId}</p>
                   </div>
                   <button 
                    onClick={() => copyToClipboard(bankDetails.upiId, 'upi')}
                    className="p-2 bg-white/10 hover:bg-[#C5A059] rounded-lg text-white transition-all"
                   >
                     {copied && activeId === 'upi' ? <Check size={14} /> : <Copy size={14} />}
                   </button>
                </div>
              </div>
            </div>

            {/* QUICK TRUST BOX */}
            <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-lg shadow-maroon/5 flex items-center gap-6">
               <div className="w-16 h-16 rounded-full bg-[#FCFAF7] border border-[#C5A059]/20 flex items-center justify-center text-[#800000]">
                  <Heart size={30} fill="currentColor" className="opacity-20" />
               </div>
               <div>
                  <h4 className="text-[#1C1917] font-bold text-sm uppercase tracking-wider">Instant Seva</h4>
                  <p className="text-xs text-slate-400 mt-1">Supports GPay, PhonePe, Paytm and all banking apps.</p>
               </div>
            </div>
          </motion.div>

        </div>

        {/* FOOTER NOTE */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-16 text-center"
        >
          <p className="text-slate-400 text-xs font-medium italic">
            "Your donation is secure and goes directly towards foundation projects. Tax receipts are issued upon request."
          </p>
        </motion.div>
      </div>
    </section>
  );
}