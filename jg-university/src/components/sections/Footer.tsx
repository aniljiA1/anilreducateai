'use client'
import { GraduationCap, Facebook, Twitter, Instagram, Youtube, Linkedin, ArrowRight } from 'lucide-react'

const footerLinks = {
  Programs: ['MBA', 'BBA', 'B.Tech', 'MCA', 'BCA', 'B.Com', 'Doctoral Programs', 'Certificate Courses'],
  University: ['About JG University', 'Leadership', 'Faculty', 'Campus Life', 'Research & Innovation', 'Alumni Network'],
  'Quick Links': ['Admissions', 'Scholarships', 'Placements', 'Events & News', 'Campus Tour', 'Contact Us'],
}

const socials = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-gray-400 relative overflow-hidden">
      <div className="absolute inset-0 hero-pattern opacity-10" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />

      {/* Newsletter bar */}
      <div className="relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-white font-bold text-xl font-display">Stay Updated</p>
              <p className="text-gray-400 text-sm mt-1">Get the latest news, events, and admission updates.</p>
            </div>
            <form className="flex gap-3 w-full md:w-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email…"
                className="flex-1 md:w-64 px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
              <button type="submit" className="btn-primary py-3 px-5 text-sm flex-shrink-0">
                Subscribe <ArrowRight size={14} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand col */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-900/50">
                <GraduationCap size={20} className="text-white" />
              </div>
              <div>
                <div className="font-bold text-white text-base font-display">JG University</div>
                <div className="text-[10px] text-gray-500 uppercase tracking-wider">Ahmedabad, Gujarat</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              A UGC-approved, New Age Tech-Driven University sponsored by the ASIA Charitable Trust.
              Empowering students with knowledge beyond books since 1965.
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {['UGC Approved', 'NEP 2020 Compliant', 'NAAC Accredited'].map((b) => (
                <span key={b} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">{b}</span>
              ))}
            </div>

            {/* Socials */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-brand-500 hover:border-brand-500 hover:text-white transition-all duration-200">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-bold text-sm mb-5 uppercase tracking-widest">{section}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 text-sm hover:text-brand-400 transition-colors duration-200 flex items-center gap-1.5 group">
                      <span className="w-0 h-px bg-brand-400 group-hover:w-3 transition-all duration-200" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} JG University. All rights reserved. Sponsored by ASIA Charitable Trust.
          </p>
          <div className="flex gap-4 text-xs">
            {['Privacy Policy', 'Terms of Use', 'Sitemap'].map((l) => (
              <a key={l} href="#" className="text-gray-500 hover:text-brand-400 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
