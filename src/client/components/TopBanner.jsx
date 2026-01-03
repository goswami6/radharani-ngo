import { Heart, ExternalLink, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";

export default function TopBanner() {
  return (
    /* Background: Ivory/Cream (#FAF9F6) provides a high-end feel compared to pure white */
    <div className="w-full bg-[#FAF9F6] border-b border-[#C5A059]/20">
      <div className="max-w-7xl mx-auto px-4 py-1.5 flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Spiritual Greeting - Maroon adds authority/tradition */}
        <div className="flex items-center gap-2">
          <span className="text-[#800000] font-bold tracking-widest text-[10px] md:text-xs uppercase">
             Shree Radharani Charitable Foundation
          </span>
        </div>

        {/* Action Buttons & Message */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
          <p className="hidden lg:block text-slate-500 italic font-serif text-sm">
            "In the Spirit of Devotion and Service"
          </p>
          
          <div className="flex items-center gap-4">
            {/* Membership Link - Using Gold for the icon accent */}
            <Link
              to="/user/auth"
              className="group flex items-center gap-1.5 text-[#1C1C1E] hover:text-[#800000] px-2 py-1 text-xs md:text-sm font-semibold transition-colors"
            >
              <UserPlus size={14} className="text-[#C5A059]" />
              <span>Join as Member</span>
            </Link>

            {/* Vertical Divider - Using a Gold tint */}
            <div className="h-4 w-[1px] bg-[#C5A059]/30 hidden sm:block"></div>

            {/* Support Button - Switched to Maroon for a "Premium Trust" look */}
            <a
              href="/donation"
              target="_blank"
              rel="noreferrer noopener"
              className="group flex items-center gap-2 bg-[#800000] hover:bg-[#660000] text-white px-5 py-1.5 rounded-sm font-bold text-xs md:text-sm transition-all shadow-lg shadow-maroon/10"
            >
              <Heart size={14} fill="currentColor" className="text-[#C5A059]" />
              <span className="tracking-wide">SUPPORT OUR CAUSE</span>
              <ExternalLink size={12} className="opacity-50 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}