import { useState, useEffect } from "react";
import { Menu, X, Heart, ChevronDown, UserCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMobileDropdown(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const navLinks = [
    { name: "Home", href: "/" },
    {
      name: "About Us",
      dropdown: [
        { name: "Our Story", href: "/about" },
        { name: "Our Team", href: "/team" },
        { name: "Achievements", href: "/achievements" },
        { name: "Certifications", href: "/certifications" },
        { name: "Blogs", href: "/blogs" },
      ],
    },
    { name: "Gallery", href: "/gallery" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-3 top-0"
          : "bg-white py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          
          {/* LOGO AREA */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-20 h-20 flex items-center justify-center transition-transform group-hover:scale-105">
              <img src="/logo.jpeg" alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div className="hidden sm:flex flex-col">
              <h1 className="font-serif text-lg leading-none text-[#800000] tracking-tight font-bold">
                Shree Radharani <span className="text-[#C5A059]">Foundation</span>
              </h1>
              <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-gray-400 mt-1">
                Spirituality • Compassion • Service
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map((item) =>
              item.dropdown ? (
                <div key={item.name} className="relative group px-4 py-2">
                  <button className="text-[11px] font-bold text-gray-700 group-hover:text-[#800000] uppercase tracking-widest flex items-center gap-1 transition-colors">
                    {item.name}
                    <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300 text-[#C5A059]" />
                  </button>
                  {/* Dropdown Menu */}
                  <div className="absolute left-0 top-full pt-4 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                    <div className="bg-white rounded-lg shadow-xl border-t-2 border-[#C5A059] overflow-hidden p-2">
                      {item.dropdown.map((sub) => (
                        <Link key={sub.name} to={sub.href} className="block px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-[#FAF9F6] hover:text-[#800000] rounded transition-colors uppercase tracking-wider">
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={item.name} to={item.href} className="px-4 py-2 text-[11px] font-bold text-gray-700 hover:text-[#800000] uppercase tracking-widest transition-colors">
                  {item.name}
                </Link>
              )
            )}
          </nav>

          {/* DESKTOP ACTION - Premium Maroon Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link to="/donation" className="bg-[#800000] hover:bg-[#660000] text-white px-8 py-3 rounded-sm font-bold text-[10px] uppercase tracking-widest transition-all shadow-lg active:scale-95 flex items-center gap-2">
              <Heart size={14} fill="#C5A059" className="text-[#C5A059]" /> Donate Now
            </Link>
          </div>

          {/* MOBILE TOGGLE */}
          <div className="flex lg:hidden items-center gap-3">
            <Link to="/donation" className="w-10 h-10 bg-[#800000]/10 rounded-full flex items-center justify-center text-[#800000]">
              <Heart size={20} fill="currentColor" />
            </Link>
            <button onClick={() => setOpen(true)} className="p-2 text-gray-900">
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>

      {/* ===== MOBILE DRAWER ===== */}
      <div className={`fixed inset-0 z-[110] lg:hidden transition-opacity duration-500 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div className={`absolute right-0 top-0 h-full w-[85vw] bg-white transform transition-transform duration-500 ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="h-full flex flex-col">
            <div className="p-6 flex items-center justify-between border-b border-gray-100">
              <img src="/logo.png" alt="Menu Logo" className="h-12 w-auto" />
              <button onClick={() => setOpen(false)} className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                <X size={20} />
              </button>
            </div>

            <nav className="flex-grow overflow-y-auto p-6">
              <div className="space-y-1">
                {navLinks.map((item) => (
                  <div key={item.name} className="border-b border-gray-50 last:border-0">
                    {item.dropdown ? (
                      <div className="py-2">
                        <button onClick={() => setMobileDropdown(!mobileDropdown)} className="w-full flex items-center justify-between px-4 py-4 text-sm font-bold uppercase tracking-widest text-[#800000]">
                          {item.name}
                          <ChevronDown size={18} className={`transition-transform ${mobileDropdown ? "rotate-180" : ""} text-[#C5A059]`} />
                        </button>
                        <div className={`overflow-hidden transition-all duration-300 ${mobileDropdown ? "max-h-64 opacity-100 mb-4" : "max-h-0 opacity-0"}`}>
                          <div className="bg-[#FAF9F6] rounded-xl mx-2 overflow-hidden border-l-4 border-[#C5A059]">
                            {item.dropdown.map((sub) => (
                              <Link key={sub.name} to={sub.href} className="block px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">
                                {sub.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <Link to={item.href} className="block px-4 py-5 text-sm font-bold uppercase tracking-widest text-gray-900">
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </nav>

            <div className="p-6 space-y-3 bg-[#FAF9F6]">
              <Link to="/user/auth" className="flex items-center justify-center gap-3 w-full py-4 border border-[#C5A059]/30 bg-white rounded-lg font-bold uppercase tracking-widest text-[10px] text-gray-700 shadow-sm">
                <UserCircle size={18} className="text-[#C5A059]" /> Join as Member
              </Link>
              <Link to="/donation" className="flex items-center justify-center gap-3 w-full py-4 bg-[#800000] text-white rounded-lg font-bold uppercase tracking-widest text-[10px] shadow-xl">
                <Heart size={16} fill="#C5A059" className="text-[#C5A059]" /> Make a Contribution
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}