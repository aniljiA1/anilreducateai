'use client'
import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 10000, suffix: '+', label: 'Students Enrolled', desc: 'Across all programs' },
  { value: 17, suffix: '+', label: 'Colleges & Schools', desc: 'Under ASIA Charitable Trust' },
  { value: 50, suffix: '+', label: 'Programs Offered', desc: 'UG, PG, PhD & Certificate' },
  { value: 60, suffix: '+', label: 'Years of Excellence', desc: 'In education since 1965' },
  { value: 99, suffix: '%', label: 'Placement Rate', desc: 'Industry-connected placements' },
  { value: 10, suffix: '+', label: 'Industry Partners', desc: 'IBM, ISRO, SAC & more' },
]

function useCountUp(target: number, duration = 2000, active: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration, active])
  return count
}

function StatCard({ value, suffix, label, desc, active }: typeof stats[0] & { active: boolean }) {
  const count = useCountUp(value, 2000, active)
  return (
    <div className="reveal text-center group">
      <div className="inline-flex items-end gap-0.5 mb-2">
        <span className="text-5xl font-bold text-navy-900 font-display tabular-nums group-hover:text-brand-600 transition-colors duration-300">
          {count.toLocaleString()}
        </span>
        <span className="text-3xl font-bold text-brand-500 mb-1">{suffix}</span>
      </div>
      <p className="font-semibold text-gray-800 text-sm mb-1">{label}</p>
      <p className="text-gray-400 text-xs">{desc}</p>
    </div>
  )
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(true) }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} className="relative py-16 bg-white border-b border-gray-100 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-50/50 via-white to-navy-50/30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-4 stagger">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} active={active} />
          ))}
        </div>
      </div>
    </section>
  )
}
