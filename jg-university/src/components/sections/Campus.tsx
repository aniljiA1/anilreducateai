'use client'
import { Wifi, FlaskConical, BookOpenText, Microscope } from 'lucide-react'

const facilities = [
  { icon: Microscope, label: 'IIoT Lab', desc: 'Industrial Internet of Things research facility' },
  { icon: FlaskConical, label: 'R&D + Incubation', desc: 'Innovation hub for student startups' },
  { icon: BookOpenText, label: 'Tech-enabled Library', desc: 'Digital resources & modern reading spaces' },
  { icon: Wifi, label: 'Wi-Fi Enabled Campus', desc: 'High-speed internet across all facilities' },
]

// Using Unsplash placeholder images (real campus look)
const campusImages = [
  { src: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80', alt: 'University building', span: 'col-span-2 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80', alt: 'Library', span: '' },
  { src: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80', alt: 'Lab', span: '' },
  { src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80', alt: 'Classroom', span: '' },
  { src: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=600&q=80', alt: 'Campus grounds', span: '' },
]

export default function Campus() {
  return (
    <section id="campus" className="section-padding bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="section-label">Campus Life</span>
          <h2 className="mt-4 text-4xl lg:text-5xl font-bold font-display text-navy-900">
            A Campus Built for <span className="gradient-text">Brilliance</span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            State-of-the-art infrastructure designed to inspire learning, collaboration, and innovation.
          </p>
        </div>

        {/* Photo mosaic */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-14 reveal">
          {campusImages.map(({ src, alt, span }, i) => (
            <div
              key={i}
              className={`${span} overflow-hidden rounded-2xl bg-gray-200 group ${i === 0 ? 'aspect-square md:aspect-auto' : 'aspect-video md:aspect-square'}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Facilities */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 stagger">
          {facilities.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="reveal group bg-white border border-gray-100 rounded-2xl p-6 shadow-sm card-hover text-center">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Icon size={24} className="text-brand-700" />
              </div>
              <h3 className="font-bold text-gray-900 text-sm mb-1.5">{label}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
