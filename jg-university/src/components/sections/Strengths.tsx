'use client'
import { Users, Lightbulb, Brain, Briefcase } from 'lucide-react'

const strengths = [
  {
    icon: Users,
    title: 'Interdisciplinary Approach',
    desc: 'Students from a wide range of backgrounds connect, ideate and solve problems with different conceptual structures and methods of understanding.',
    color: 'bg-blue-50 text-blue-700 border-blue-100',
    iconBg: 'bg-blue-100',
    accent: '#3b82f6',
  },
  {
    icon: Brain,
    title: 'Immersive & Experiential Learning',
    desc: 'Exposure to real-life projects to develop hands-on expertise with industry use-cases and emerging technologies.',
    color: 'bg-brand-50 text-brand-700 border-brand-100',
    iconBg: 'bg-brand-100',
    accent: '#d4831e',
  },
  {
    icon: Lightbulb,
    title: 'Whole Brain Learning Pedagogy',
    desc: 'Pedagogy that empowers learners to acquire future-proof technical skills and moulds them into creative thinkers and innovators.',
    color: 'bg-purple-50 text-purple-700 border-purple-100',
    iconBg: 'bg-purple-100',
    accent: '#7c3aed',
  },
  {
    icon: Briefcase,
    title: 'Faculty from Academia & Industry',
    desc: 'Inspiration by dynamic, brilliant scholars with vast academic knowledge and real-world experience from top organisations.',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    iconBg: 'bg-emerald-100',
    accent: '#059669',
  },
]

export default function Strengths() {
  return (
    <section id="strengths" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-50 rounded-full blur-3xl opacity-60" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-navy-50 rounded-full blur-3xl opacity-60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="section-label">Our Strengths</span>
          <h2 className="mt-4 text-4xl lg:text-5xl font-bold font-display text-navy-900">
            Why Choose <span className="gradient-text">JG University</span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            A learning environment built for curiosity, creativity, and career readiness.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 stagger">
          {strengths.map(({ icon: Icon, title, desc, color, iconBg, accent }, i) => (
            <div
              key={title}
              className={`reveal group relative border rounded-3xl p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${color} overflow-hidden`}
            >
              {/* Number watermark */}
              <div className="absolute top-4 right-5 text-7xl font-black opacity-[0.06] font-display select-none">
                {String(i + 1).padStart(2, '0')}
              </div>

              <div className={`w-14 h-14 rounded-2xl ${iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <Icon size={26} style={{ color: accent }} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-3 leading-snug">{title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>

              <div className="mt-5 h-1 w-12 rounded-full" style={{ background: accent }} />
            </div>
          ))}
        </div>

        {/* Bottom highlight bar */}
        <div className="mt-16 reveal bg-gradient-to-r from-navy-900 to-navy-950 rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute inset-0 hero-pattern opacity-10 rounded-3xl" />
          <div className="relative text-center sm:text-left">
            <p className="text-white font-bold text-xl font-display">Ready to start your journey?</p>
            <p className="text-gray-400 text-sm mt-1">Join 10,000+ students building their future at JG University.</p>
          </div>
          <a href="#cta" className="relative btn-primary py-3.5 px-8 shadow-2xl shadow-brand-500/30 flex-shrink-0">
            Apply Now →
          </a>
        </div>
      </div>
    </section>
  )
}
