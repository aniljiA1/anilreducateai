'use client'
import { CheckCircle2, GraduationCap, Globe, Lightbulb, Trophy } from 'lucide-react'

const salientFeatures = [
  'National Education Policy (NEP) 2020 & UGC Compliant Programmes',
  'Faculty with Industry Experience and Academic Expertise',
  'Collaboration with Foreign Universities for Student Exchange',
  'Hands-on Experience using Industry Use-Cases & Emerging Tech',
  'Full Pay On-The-Job Training Opportunities',
  'Cross-Cultural and Cross-Sectoral Internships',
  'Course-Embedded Capstone Projects',
  '24×7 Accessibility of Facilities to Students & Faculty',
]

const pillars = [
  { icon: GraduationCap, title: 'Academic Excellence', desc: 'Rigorous, globally benchmarked curriculum designed with industry leaders' },
  { icon: Globe, title: 'Global Perspective', desc: 'International collaborations, student exchange, and cross-cultural exposure' },
  { icon: Lightbulb, title: 'Innovation Focus', desc: 'IIoT Lab, R&D incubation, and emerging tech integrated into every programme' },
  { icon: Trophy, title: 'Proven Outcomes', desc: 'Industry-connected placements with leading organisations across sectors' },
]

export default function About() {
  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-50/60 to-transparent pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-navy-50 blur-3xl opacity-60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="section-label">About Us</span>
          <h2 className="mt-4 text-4xl lg:text-5xl font-bold font-display text-navy-900">
            Empowering the <span className="gradient-text">Next Generation</span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-lg">
            A UGC-approved university sponsored by the ASIA Charitable Trust — 60+ years of shaping India&apos;s finest minds.
          </p>
        </div>

        {/* Two col: quote + pillars */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Left: vision quote */}
          <div className="reveal-left">
            <div className="relative bg-gradient-to-br from-navy-900 to-navy-950 rounded-3xl p-10 text-white overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
              <div className="text-6xl text-brand-400 font-display leading-none mb-4">&ldquo;</div>
              <p className="text-gray-200 text-lg leading-relaxed mb-6 relative z-10">
                JG University empowers its students not to restrict themselves — rather explore and gain
                wisdom beyond the pages of books. Our pedagogy is designed to match everyday challenges
                and bring out the academic brilliance of knowledge seekers.
              </p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-brand-500 flex items-center justify-center font-bold text-lg">
                  MP
                </div>
                <div>
                  <p className="font-semibold text-white">M.P. Chandran</p>
                  <p className="text-brand-300 text-sm">President, JG University</p>
                </div>
              </div>
              {/* Grid decoration */}
              <div className="absolute inset-0 grid-pattern opacity-30 rounded-3xl" />
            </div>

            {/* Second quote card */}
            <div className="mt-6 bg-brand-50 border border-brand-100 rounded-2xl p-6">
              <p className="text-gray-700 text-sm leading-relaxed italic">
                &ldquo;Excellence is a matter of choice. JG University desires to strike an equilibrium
                between state-of-the-art infrastructure and high-quality education that is recognised globally.&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-200 flex items-center justify-center font-bold text-brand-800 text-sm">
                  AD
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Dr. CA Achyut Dani</p>
                  <p className="text-gray-500 text-xs">Director-General & Provost</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: pillars */}
          <div className="reveal-right">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 stagger">
              {pillars.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm card-hover reveal">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center mb-4">
                    <Icon size={22} className="text-brand-700" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Salient features */}
        <div className="reveal bg-gradient-to-br from-navy-950 to-navy-900 rounded-3xl p-10 relative overflow-hidden">
          <div className="absolute inset-0 hero-pattern opacity-20 rounded-3xl" />
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-white font-display mb-8 text-center">
              JG University <span className="text-brand-400">Salient Features</span>
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 stagger">
              {salientFeatures.map((f) => (
                <div key={f} className="flex items-start gap-3 reveal">
                  <CheckCircle2 size={18} className="text-brand-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300 text-sm leading-relaxed">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
