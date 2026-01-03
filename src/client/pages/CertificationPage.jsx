import React from 'react';
import { ShieldCheck, Download, FileText, ExternalLink, Award, Landmark, Scale, ScrollText, Sparkles, CheckCircle2 } from 'lucide-react';

const CertificationPage = () => {
  const legalDocs = [
    {
      title: "80G Registration",
      subtitle: "Tax Exemption for Donors",
      id: "CERT-80G-2024",
      desc: "Allows our donors to claim 50% tax deduction on their contributions under the Income Tax Act.",
      icon: <Scale size={32} className="text-[#C5A059]" />,
      delay: "0"
    },
    {
      title: "12A Certification",
      subtitle: "Tax Exemption for Foundation",
      id: "REG-12A-1102",
      desc: "Official government certification granting the foundation exemption from paying income tax on donations.",
      icon: <Landmark size={32} className="text-[#C5A059]" />,
      delay: "100"
    },
    {
      title: "Trust Deed",
      subtitle: "Legal Formation Document",
      id: "TRUST-SHIV-4421",
      desc: "The primary legal instrument outlining the foundation's objectives, spiritual rules, and founding principles.",
      icon: <ScrollText size={32} className="text-[#C5A059]" />,
      delay: "200"
    },
    {
      title: "CSR Form 1",
      subtitle: "Corporate Social Responsibility",
      id: "CSR-REG-0092",
      desc: "Registration with the Ministry of Corporate Affairs to undertake spiritual CSR activities for companies.",
      icon: <Award size={32} className="text-[#C5A059]" />,
      delay: "300"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FCFAF7] font-sans selection:bg-[#C5A059] selection:text-white">
      
      {/* --- HERITAGE HERO SECTION --- */}
      <section className="relative py-32 bg-[#800000] overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/paper-fibers.png")` }} />
        
        {/* Decorative Glows */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C5A059]/10 rounded-full blur-[140px] -translate-y-1/2 translate-x-1/3"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-16">

          {/* TEXT CONTENT */}
          <div className="max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/20 text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.4em] mb-8 backdrop-blur-md animate-reveal">
              <Sparkles size={14} className="animate-pulse" />
              Ethics & Governance
            </div>

            <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 leading-[0.9] tracking-tighter animate-reveal">
              Legal <span className="text-[#C5A059] italic text-4xl md:text-7xl">Compliance.</span>
            </h1>

            <p className="text-white/70 text-xl font-light leading-relaxed max-w-xl animate-reveal [animation-delay:200ms]">
              Radharani Charitable Foundation upholds the highest standards of integrity. 
              Our certifications are a testament to our commitment to transparency.
            </p>
          </div>

          {/* TRUST SEAL COMPONENT */}
          <div className="relative group animate-reveal [animation-delay:400ms]">
            <div className="absolute inset-0 bg-[#C5A059]/20 blur-3xl opacity-50 group-hover:opacity-80 transition-opacity rounded-full" />

            <div className="relative w-64 h-64 md:w-80 md:h-80 bg-[#FCFAF7] rounded-full border-4 border-[#C5A059]/30 shadow-2xl flex flex-col items-center justify-center text-center p-8">
              <div className="w-20 h-20 bg-[#800000] rounded-full flex items-center justify-center mb-5 shadow-lg">
                <ShieldCheck size={40} className="text-[#C5A059]" />
              </div>

              <span className="text-[#800000] font-serif font-bold text-2xl mb-1 tracking-tight">Verified NGO</span>
              <span className="text-[#C5A059] text-[10px] font-black uppercase tracking-[0.3em]">Reg No: E-12345/MH</span>

              {/* SPINNING DECORATIVE RINGS */}
              <div className="absolute inset-2 border-t-2 border-r-2 border-[#800000]/10 rounded-full animate-spin-slow"></div>
              <div className="absolute inset-0 border-b-2 border-l-2 border-[#C5A059]/30 rounded-full animate-spin-reverse"></div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-24">

        {/* --- DOCUMENTS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          {legalDocs.map((doc, index) => (
            <div
              key={index}
              style={{ animationDelay: `${doc.delay}ms` }}
              className="group relative bg-white p-12 rounded-[2.5rem] border border-[#800000]/5 hover:border-[#C5A059]/40 transition-all duration-500 hover:shadow-2xl hover:shadow-[#800000]/5 flex flex-col justify-between animate-reveal opacity-0"
            >
              <div className="flex justify-between items-start mb-10">
                <div className="w-16 h-16 bg-[#800000]/5 rounded-2xl flex items-center justify-center group-hover:bg-[#800000] group-hover:text-white transition-all duration-500">
                  {doc.icon}
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[9px] font-black text-[#800000] uppercase tracking-widest bg-[#FCFAF7] border border-[#800000]/10 px-4 py-2 rounded-full">
                    {doc.id}
                  </span>
                  <div className="mt-3 flex items-center gap-1 text-emerald-600 font-bold text-[9px] uppercase tracking-tighter">
                     <CheckCircle2 size={12} /> Validated
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-3xl font-serif font-bold text-[#1A1A1A] mb-2">{doc.title}</h3>
                <p className="text-[#C5A059] font-bold text-[10px] uppercase tracking-[0.25em] mb-6">{doc.subtitle}</p>
                <p className="text-slate-500 font-light leading-relaxed mb-12 text-lg">
                  {doc.desc}
                </p>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 flex items-center justify-center gap-3 bg-[#800000] text-white py-5 rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-[#C5A059] transition-all duration-300 shadow-lg shadow-[#800000]/20">
                  <Download size={16} />
                  Download Registry
                </button>
                <button className="w-16 h-16 flex items-center justify-center bg-white border border-[#800000]/10 text-slate-400 rounded-2xl hover:text-[#800000] hover:border-[#800000] transition-all">
                  <ExternalLink size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* --- BRANDED AUDIT HIGHLIGHT --- */}
        <div className="bg-[#1A0000] rounded-[3.5rem] p-12 md:p-24 text-white flex flex-col lg:flex-row items-center gap-20 overflow-hidden relative group shadow-2xl shadow-maroon/20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-[100px]" />
          
          <div className="relative z-10 flex-1 text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 tracking-tight">Radical <br/><span className="text-[#C5A059]">Transparency.</span></h2>
            <p className="text-white/60 text-xl font-light mb-12 max-w-xl leading-relaxed">
              Every drop of contribution flows toward its intended sacred purpose. 
              Our annual financial audits are published openly for our community of seekers.
            </p>
            <button className="px-12 py-5 bg-[#C5A059] text-[#800000] rounded-full font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-white transition-all shadow-2xl active:scale-95">
              Contact Compliance Team
            </button>
          </div>

          {/* FLOATING REPORT CARD */}
          <div className="relative z-10 w-full md:w-auto animate-float">
            <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-12 rounded-[3rem] shadow-2xl">
              <div className="flex items-center gap-6 mb-10">
                <div className="w-16 h-16 bg-[#C5A059] text-[#800000] rounded-2xl flex items-center justify-center shadow-lg">
                  <FileText size={28} />
                </div>
                <div>
                  <p className="font-serif font-bold text-xl leading-tight text-white">Impact Report 2026</p>
                  <p className="text-[10px] text-[#C5A059] font-black uppercase tracking-[0.2em] mt-1 italic">Verified Audit • 4.2 MB</p>
                </div>
              </div>
              <button className="w-full py-5 bg-white text-[#800000] hover:bg-[#C5A059] rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em] transition-all border border-white/5">
                View Digital Audit
              </button>
            </div>
          </div>

          <Landmark className="absolute -bottom-20 -right-20 text-white opacity-[0.02] w-96 h-96" />
        </div>
      </div>

      {/* --- CUSTOM STYLES --- */}
      <style>{`
        @keyframes reveal {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-reveal {
          animation: reveal 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        .animate-spin-slow {
          animation: spin-slow 15s linear infinite;
        }
        .animate-spin-reverse {
          animation: spin-reverse 20s linear infinite;
        }
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default CertificationPage;