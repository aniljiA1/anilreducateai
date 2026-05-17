'use client'
import { useState, useEffect, useRef, useCallback } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Jigardan Gadhvi',
    role: 'Celebrity Singer',
    program: 'Alumni',
    initials: 'JG',
    color: 'from-orange-400 to-rose-500',
    quote: 'As a celebrity singer today, I owe a great deal to JG for shaping me into the person I am. The faculty members were more than just teachers — they served as mentors who supported and guided us at every step. At JG, we were given a nurturing environment where we could explore our passions freely.',
  },
  {
    name: 'Parth Rupareliya',
    role: 'Art Director',
    program: 'Alumni',
    initials: 'PR',
    color: 'from-blue-400 to-indigo-500',
    quote: 'My time at JG was one of my most fulfilling and life-changing experiences. The faculty are highly experienced and dedicated to providing personalized attention. The programme helped me develop a strong foundation and equipped me with the skills necessary to succeed professionally.',
  },
  {
    name: 'Yatendra Sinh Joddha',
    role: 'Technical Lead, Tata Consultancy Services',
    program: 'BCA',
    initials: 'YJ',
    color: 'from-emerald-400 to-teal-500',
    quote: 'My education at JG has played a pivotal role in shaping my career as a Technical Head at TCS. The BCA program provided me with a strong foundation in IT, and the faculties focus on giving the best training gave me the opportunity to apply my knowledge in real-world scenarios.',
  },
  {
    name: 'Krishna Soni',
    role: 'Assistant Manager, ICICI Bank',
    program: 'BBA',
    initials: 'KS',
    color: 'from-violet-400 to-purple-600',
    quote: 'The Management programme offers cutting-edge course design, top-notch industry teachers, and hands-on experience projects. I was encouraged to uncover skills I had no idea I possessed. The university places a strong emphasis on personality development in addition to academics.',
  },
  {
    name: 'Disha Thaker',
    role: 'Project Associate, Cognizant',
    program: 'BCA',
    initials: 'DT',
    color: 'from-pink-400 to-rose-600',
    quote: 'I gained a solid foundation in computer science and programming languages from the BCA programme, and the emphasis on practical learning through projects allowed me to use my skills. My work has benefited greatly from the emphasis on practical learning.',
  },
  {
    name: 'Chintan Vyas',
    role: 'Manager, Nexa',
    program: 'B.Com',
    initials: 'CV',
    color: 'from-amber-400 to-orange-500',
    quote: 'JG has provided many possibilities that have the potential to change people\'s lives. The faculty believe that while formal education might earn you a living, self-education earns you a fortune! The university has numerous unique characteristics that make it innovative and educative.',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [animating, setAnimating] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const goto = useCallback((idx: number) => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => {
      setActive((idx + testimonials.length) % testimonials.length)
      setAnimating(false)
    }, 250)
  }, [animating])

  useEffect(() => {
    intervalRef.current = setInterval(() => goto(active + 1), 6000)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [active, goto])

  const t = testimonials[active]

  return (
    <section id="testimonials" className="section-padding bg-navy-950 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-pattern opacity-20" />
      <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-navy-600/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 reveal">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-brand-300 text-xs font-bold uppercase tracking-widest">
            Alumni Stories
          </span>
          <h2 className="mt-4 text-4xl lg:text-5xl font-bold font-display text-white">
            Voices of <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-300">Success</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Hear from our alumni who are making a difference in their fields across the world.
          </p>
        </div>

        {/* Main testimonial card */}
        <div className="max-w-4xl mx-auto reveal">
          <div className={`transition-opacity duration-250 ${animating ? 'opacity-0' : 'opacity-100'}`}>
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 lg:p-12 text-center">
              {/* Quote icon */}
              <div className="absolute top-8 left-8 opacity-20">
                <Quote size={48} className="text-brand-400" />
              </div>

              {/* Avatar */}
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6 shadow-xl`}>
                {t.initials}
              </div>

              {/* Program badge */}
              <span className="inline-block px-3 py-1 rounded-full bg-brand-500/20 border border-brand-500/30 text-brand-300 text-xs font-semibold mb-6">
                {t.program}
              </span>

              {/* Quote */}
              <blockquote className="text-gray-200 text-lg lg:text-xl leading-relaxed mb-8 max-w-2xl mx-auto font-display italic">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div>
                <p className="text-white font-bold text-lg">{t.name}</p>
                <p className="text-brand-400 text-sm">{t.role}</p>
              </div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#d4831e" className="drop-shadow">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={() => goto(active - 1)} className="w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white hover:bg-brand-500 hover:border-brand-500 transition-all flex items-center justify-center">
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goto(i)}
                  className={`transition-all duration-300 rounded-full ${i === active ? 'w-8 h-2.5 bg-brand-500' : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/60'}`}
                />
              ))}
            </div>

            <button onClick={() => goto(active + 1)} className="w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white hover:bg-brand-500 hover:border-brand-500 transition-all flex items-center justify-center">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Bottom mini cards */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 stagger">
          {testimonials.map((t2, i) => (
            <button
              key={i}
              onClick={() => goto(i)}
              className={`reveal group flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all duration-200 ${
                i === active
                  ? 'bg-white/15 border-brand-500/50 scale-105'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t2.color} flex items-center justify-center text-white font-bold text-sm`}>
                {t2.initials}
              </div>
              <div className="text-center">
                <p className="text-white text-xs font-semibold leading-tight">{t2.name.split(' ')[0]}</p>
                <p className="text-gray-500 text-[10px]">{t2.program}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
