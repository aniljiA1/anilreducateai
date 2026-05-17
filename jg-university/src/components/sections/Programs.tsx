'use client'
import { useState } from 'react'
import { ArrowRight, ChevronRight, Clock, BookOpen, Cpu, Scale, Microscope } from 'lucide-react'

const categories = [
  { id: 'ug', label: 'Undergraduate', icon: BookOpen },
  { id: 'pg', label: 'Postgraduate', icon: Cpu },
  { id: 'doctoral', label: 'Doctoral (Ph.D)', icon: Microscope },
  { id: 'cert', label: 'Certificate', icon: Clock },
]

const programs: Record<string, { name: string; duration: string; highlight?: boolean }[]> = {
  ug: [
    { name: 'BBA', duration: '3 years · 6 semesters', highlight: true },
    { name: 'BBA (Hons)', duration: '4 years · 8 semesters' },
    { name: 'iMBA', duration: '5 years · 10 semesters', highlight: true },
    { name: 'B.Com', duration: '3 years · 6 semesters' },
    { name: 'B.Com (Hons) with ACCA', duration: '4 years · 8 semesters', highlight: true },
    { name: 'BCA', duration: '3 years · 6 semesters' },
    { name: 'B.Tech – CSE', duration: '4 years · 8 semesters', highlight: true },
    { name: 'B.Tech – AI & Data Science', duration: '4 years · 8 semesters', highlight: true },
    { name: 'B.Tech – AI & Machine Learning', duration: '4 years · 8 semesters' },
    { name: 'B.Sc – Forensic Science', duration: '3–5 years' },
    { name: 'B.Sc – Quantum Computing', duration: '3–5 years', highlight: true },
    { name: 'LL.B.', duration: '3 years · 6 semesters' },
  ],
  pg: [
    { name: 'MBA', duration: '2 years · 4 semesters', highlight: true },
    { name: 'Masters – International Trade & Finance', duration: '2 years · 4 semesters' },
    { name: 'Masters – Aviation, Hospitality & Travel', duration: '2 years · 4 semesters' },
    { name: 'M.Com (Hons)', duration: '2 years · 4 semesters' },
    { name: 'MCA', duration: '2 years · 4 semesters', highlight: true },
    { name: 'MCA – AI & Full Stack Development', duration: '2 years · 4 semesters', highlight: true },
    { name: 'M.Sc – Cyber Security & Digital Forensics', duration: '2 years · 4 semesters' },
    { name: 'M.Sc – Forensic Science & Technology', duration: '2 years · 4 semesters' },
    { name: 'M.Sc – Clinical Embryology & ART', duration: '2 years · 4 semesters' },
    { name: 'LL.M.', duration: '2 years · 4 semesters' },
  ],
  doctoral: [
    { name: 'Ph.D – Commerce', duration: 'Research Programme', highlight: true },
    { name: 'Ph.D – Management', duration: 'Research Programme' },
    { name: 'Ph.D – Computing', duration: 'Research Programme', highlight: true },
    { name: 'Ph.D – Interdisciplinary', duration: 'Research Programme' },
    { name: 'Ph.D – Law', duration: 'Research Programme' },
  ],
  cert: [
    { name: 'Data Science, AI & ML', duration: 'Short-term', highlight: true },
    { name: 'Metaverse', duration: 'Short-term' },
    { name: 'Blockchain', duration: 'Short-term' },
    { name: 'Digital Marketing', duration: 'Short-term', highlight: true },
    { name: 'Cyber Security', duration: 'Short-term' },
    { name: 'Full Stack Architect', duration: 'Short-term', highlight: true },
    { name: 'Industrial IoT', duration: 'Short-term' },
    { name: 'Azure DevOps', duration: 'Short-term' },
    { name: 'Robotic Process Automation', duration: 'Short-term' },
    { name: 'Mobile Applications', duration: 'Short-term' },
  ],
}

const catColors: Record<string, string> = {
  ug: 'from-blue-500 to-blue-700',
  pg: 'from-brand-500 to-brand-700',
  doctoral: 'from-purple-500 to-purple-700',
  cert: 'from-emerald-500 to-emerald-700',
}

export default function Programs() {
  const [active, setActive] = useState('ug')

  return (
    <section id="programs" className="section-padding bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-400 via-navy-600 to-brand-500" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="section-label">Programmes</span>
          <h2 className="mt-4 text-4xl lg:text-5xl font-bold font-display text-navy-900">
            Find Your <span className="gradient-text">Perfect Program</span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            50+ UGC-approved programmes across business, technology, science, law, and emerging disciplines.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 reveal">
          {categories.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                active === id
                  ? `bg-gradient-to-r ${catColors[id]} text-white shadow-lg scale-105`
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-300 hover:text-brand-600'
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>

        {/* Program grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {programs[active].map((prog, i) => (
            <div
              key={prog.name}
              className={`reveal group relative bg-white border rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer ${
                prog.highlight ? 'border-brand-200 shadow-md shadow-brand-100/50' : 'border-gray-100 shadow-sm'
              }`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {prog.highlight && (
                <span className="absolute -top-2.5 right-4 text-[10px] font-bold uppercase tracking-wider bg-brand-500 text-white px-2.5 py-0.5 rounded-full">
                  Popular
                </span>
              )}
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${catColors[active]} flex items-center justify-center mb-3 opacity-80 group-hover:opacity-100 transition-opacity`}>
                <BookOpen size={16} className="text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-sm leading-snug mb-1.5 group-hover:text-brand-600 transition-colors">
                {prog.name}
              </h3>
              <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                <Clock size={11} />
                {prog.duration}
              </div>
              <div className="mt-3 flex items-center gap-1 text-brand-500 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <ChevronRight size={12} />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center reveal">
          <a href="#cta" className="btn-primary inline-flex text-base py-3.5 px-8">
            Apply for Admission <ArrowRight size={18} />
          </a>
          <p className="mt-3 text-gray-400 text-sm">Applications for 2025–26 are now open</p>
        </div>
      </div>
    </section>
  )
}
