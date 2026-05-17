'use client'
import { ArrowRight, Play, Star, Users, Award, BookOpen } from 'lucide-react'
import { useState } from 'react'

export default function Hero() {
  const [videoOpen, setVideoOpen] = useState(false)

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-navy-950">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-brand-950" />
      <div className="absolute inset-0 hero-pattern opacity-40" />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-navy-600/30 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-600/5 rounded-full blur-3xl" />

      {/* Floating badges */}
      <div className="absolute top-28 right-8 lg:right-24 animate-float hidden md:flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-2.5 text-white text-sm font-medium shadow-xl">
        <Star size={14} className="text-brand-400 fill-brand-400" />
        UGC Approved University
      </div>
      <div className="absolute bottom-32 left-8 lg:left-20 animate-float hidden md:flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-2.5 text-white text-sm font-medium shadow-xl" style={{ animationDelay: '1.5s' }}>
        <Award size={14} className="text-brand-400" />
        Since 1965 · 17+ Colleges
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/20 border border-brand-500/30 text-brand-300 text-xs font-bold uppercase tracking-widest mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
              Admissions Open 2025–26
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 animate-fade-up">
              Knowledge{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-300">
                Beyond
              </span>
              <br />Books
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl animate-fade-up" style={{ animationDelay: '0.15s' }}>
              JG University — a New Age Tech-Driven University in Ahmedabad shaping future leaders
              with UGC-approved programmes, industry-relevant curriculum, and world-class faculty.
            </p>

            <div className="flex flex-wrap gap-4 mb-12 animate-fade-up" style={{ animationDelay: '0.25s' }}>
              <a href="#programs" className="btn-primary text-base py-3.5 px-8 shadow-2xl shadow-brand-500/40">
                Explore Programs <ArrowRight size={18} />
              </a>
              <button
                onClick={() => setVideoOpen(true)}
                className="btn-ghost-white text-base py-3.5 px-7"
              >
                <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Play size={14} className="fill-white ml-0.5" />
                </span>
                Watch Video
              </button>
            </div>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-8 animate-fade-up" style={{ animationDelay: '0.35s' }}>
              {[
                { icon: Users, value: '10,000+', label: 'Students' },
                { icon: BookOpen, value: '50+', label: 'Programs' },
                { icon: Award, value: '99%', label: 'Placement' },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <Icon size={18} className="text-brand-400" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-lg leading-tight">{value}</div>
                    <div className="text-gray-400 text-xs">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — card stack */}
          <div className="relative hidden lg:flex justify-center items-center">
            {/* Main card */}
            <div className="relative w-[380px] bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl animate-float">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-500 rounded-2xl flex items-center justify-center shadow-xl rotate-6">
                <GradCap />
              </div>
              <div className="mb-6 pr-12">
                <p className="text-brand-300 text-xs font-bold uppercase tracking-widest mb-1">Featured Program</p>
                <h3 className="text-white font-bold text-2xl font-display">MBA Program</h3>
                <p className="text-gray-400 text-sm mt-1">2 Years · 4 Semesters</p>
              </div>
              <div className="space-y-3">
                {['Industry Expert Faculty', 'Global Collaborations', 'Full Pay Internships', '100% Placement Support'].map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-brand-500/30 border border-brand-500/50 flex items-center justify-center flex-shrink-0">
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1.5" stroke="#d4831e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                    <span className="text-gray-300 text-sm">{f}</span>
                  </div>
                ))}
              </div>
              <a href="#programs" className="mt-6 w-full btn-primary justify-center text-sm py-2.5">
                Learn More <ArrowRight size={14} />
              </a>
            </div>

            {/* Floating secondary cards */}
            <div className="absolute -left-12 top-8 bg-white rounded-2xl shadow-2xl p-4 w-44 animate-float" style={{ animationDelay: '0.8s' }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-brand-100 flex items-center justify-center">
                  <Star size={14} className="text-brand-600 fill-brand-400" />
                </div>
                <span className="text-xs font-bold text-gray-800">Top Rated</span>
              </div>
              <p className="text-2xl font-bold text-navy-900">4.8 <span className="text-brand-500">★</span></p>
              <p className="text-xs text-gray-400 mt-0.5">Student Rating</p>
            </div>

            <div className="absolute -right-8 bottom-16 bg-white rounded-2xl shadow-2xl p-4 w-44 animate-float" style={{ animationDelay: '1.2s' }}>
              <p className="text-xs text-gray-500 mb-1">Affiliated Partners</p>
              <p className="text-2xl font-bold text-navy-900">IBM <span className="text-brand-500">&</span> ISRO</p>
              <p className="text-xs text-gray-400 mt-0.5">& 8 more partners</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-gray-500 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gray-500 to-transparent" />
      </div>

      {/* Video modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div className="relative w-full max-w-3xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setVideoOpen(false)} className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              ✕
            </button>
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/QuRupPh1kAU?autoplay=1"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  )
}

function GradCap() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  )
}
