'use client'
import { Linkedin, Mail } from 'lucide-react'

const leaders = [
  {
    name: 'M.P. Chandran',
    role: 'President, JG University',
    initials: 'MP',
    color: 'from-brand-500 to-brand-700',
    bio: 'A postgraduate in management with 30+ years of experience at board-level positions in public and private sectors. Chairperson of the Education Task Force, Gujarat Chamber of Commerce and Industry, and Chairman of ASIA Charitable Trust.',
    tags: ['30+ Years Experience', 'Board Level Leadership', 'Education Reformer'],
  },
  {
    name: 'Dr. CA Achyut Dani',
    role: 'Director-General & Provost',
    initials: 'AD',
    color: 'from-navy-600 to-navy-900',
    bio: '21+ years in academics and industry, doctorate in management and commerce, research guide, fellow member of CRET (ICAI), Bharat Jyoti Award recipient and Gem of CA Profession Award winner.',
    tags: ['Bharat Jyoti Award', 'ICAI Fellow', 'PhD in Management'],
  },
]

const faculty = [
  { name: 'Dr. Namika Patel', school: 'School of Management', initials: 'NP', color: 'from-pink-400 to-rose-500' },
  { name: 'Dr. Hitesh Harwani', school: 'School of Management', initials: 'HH', color: 'from-blue-400 to-indigo-500' },
  { name: 'CA CPA Harshil Trivedi', school: 'School of Commerce', initials: 'HT', color: 'from-emerald-400 to-teal-500' },
  { name: 'Dr. Sanjay Christian', school: 'School of Management', initials: 'SC', color: 'from-violet-400 to-purple-600' },
  { name: 'Dr. Megha Bhatt', school: 'School of Commerce', initials: 'MB', color: 'from-amber-400 to-orange-500' },
  { name: 'Dr. S Pushpalatha', school: 'School of Computing', initials: 'SP', color: 'from-cyan-400 to-sky-500' },
  { name: 'Dr. Mona Shah', school: 'School of Computing', initials: 'MS', color: 'from-rose-400 to-pink-600' },
  { name: 'Dr. Vaibhav Shah', school: 'Registrar (I/c)', initials: 'VS', color: 'from-lime-400 to-green-600' },
]

export default function Leaders() {
  return (
    <section id="leaders" className="section-padding bg-gray-50 relative overflow-hidden">
      <div className="absolute -top-32 right-0 w-80 h-80 bg-brand-50 rounded-full blur-3xl opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="section-label">Leadership</span>
          <h2 className="mt-4 text-4xl lg:text-5xl font-bold font-display text-navy-900">
            Our <span className="gradient-text">Visionary Leaders</span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Guided by experienced academicians and industry leaders committed to excellence.
          </p>
        </div>

        {/* Top leadership */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {leaders.map((l) => (
            <div key={l.name} className="reveal group bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-gradient-to-br from-gray-50 to-gray-100 -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />

              <div className="relative flex items-start gap-5">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${l.color} flex items-center justify-center text-white font-bold text-xl shadow-lg flex-shrink-0`}>
                  {l.initials}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-xl font-display">{l.name}</h3>
                  <p className="text-brand-600 text-sm font-medium mb-3">{l.role}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {l.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-0.5 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-xs font-medium">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="relative text-gray-600 text-sm leading-relaxed mt-4 border-t border-gray-100 pt-4">{l.bio}</p>

              <div className="flex gap-3 mt-5">
                <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-brand-100 hover:text-brand-600 transition-colors">
                  <Linkedin size={14} />
                </button>
                <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-brand-100 hover:text-brand-600 transition-colors">
                  <Mail size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Faculty grid */}
        <div className="reveal">
          <h3 className="text-2xl font-bold font-display text-navy-900 text-center mb-8">
            Distinguished Faculty
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 stagger">
            {faculty.map((f) => (
              <div key={f.name} className="reveal group text-center">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white font-bold text-base mx-auto mb-2 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-md`}>
                  {f.initials}
                </div>
                <p className="text-gray-800 text-xs font-semibold leading-tight">{f.name}</p>
                <p className="text-gray-400 text-[10px] mt-0.5">{f.school}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a href="#" className="btn-outline text-sm">View All Faculty →</a>
          </div>
        </div>
      </div>
    </section>
  )
}
