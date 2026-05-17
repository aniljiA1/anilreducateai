"use client";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, GraduationCap, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  {
    label: "Programs",
    href: "#programs",
    sub: ["Undergraduate", "Postgraduate", "Doctoral", "Certificate Courses"],
  },
  { label: "About", href: "#about" },
  { label: "Campus", href: "#campus" },
  { label: "Faculty", href: "#leaders" },
  { label: "Contact", href: "#cta" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-brand-600 text-white text-center text-xs py-2 px-4 font-medium tracking-wide">
        🎓 &nbsp; Admissions Open 2025–26 &nbsp;|&nbsp; UGC Approved University
        &nbsp;|&nbsp;
        <a href="#cta" className="underline hover:no-underline ml-1">
          Apply Now →
        </a>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg shadow-black/5"
            : "bg-white border-b border-gray-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-md shadow-brand-500/30 group-hover:scale-105 transition-transform">
                <GraduationCap size={22} className="text-white" />
              </div>
              <div>
                <div className="font-bold text-navy-900 text-base leading-tight font-display">
                  JG University
                </div>
                <div className="text-[10px] text-gray-400 font-medium tracking-wider uppercase">
                  Ahmedabad, Gujarat
                </div>
              </div>
            </a>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative group"
                  onMouseEnter={() => link.sub && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a
                    href={link.href}
                    className="flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-brand-600 hover:bg-brand-50 transition-all"
                  >
                    {link.label}
                    {link.sub && (
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${activeDropdown === link.label ? "rotate-180" : ""}`}
                      />
                    )}
                  </a>
                  {link.sub && activeDropdown === link.label && (
                    <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-2xl shadow-xl shadow-black/10 border border-gray-100 py-2 z-50 animate-fade-in">
                      {link.sub.map((s) => (
                        <a
                          key={s}
                          href="#programs"
                          className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-brand-50 hover:text-brand-600 transition-colors"
                        >
                          {s}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+918750427198"
                className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-600 transition-colors"
              >
                <Phone size={14} />
                <span>+91 87 5042 7198</span>
              </a>
              <a href="#cta" className="btn-primary text-sm py-2.5 px-5">
                Apply Now
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-gray-100 bg-white animate-fade-in">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-600 transition-colors"
                  >
                    {link.label}
                  </a>
                  {link.sub && (
                    <div className="ml-4 mt-1 space-y-0.5">
                      {link.sub.map((s) => (
                        <a
                          key={s}
                          href="#programs"
                          onClick={() => setOpen(false)}
                          className="block px-4 py-2 text-xs text-gray-500 hover:text-brand-600 transition-colors"
                        >
                          → {s}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-3 border-t border-gray-100 mt-3">
                <a
                  href="#cta"
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full justify-center"
                >
                  Apply Now
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
