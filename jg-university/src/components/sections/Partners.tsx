'use client'

const partners = [
  { name: 'IBM', abbr: 'IBM' },
  { name: 'ISRO', abbr: 'ISRO' },
  { name: 'SAC', abbr: 'SAC' },
  { name: 'Yudiz Solutions', abbr: 'Yudiz' },
  { name: 'Dev Information', abbr: 'Dev Info' },
  { name: 'Aventure IT', abbr: 'Aventure' },
  { name: 'Samy Industries', abbr: 'Samy' },
  { name: 'Asian African CCI', abbr: 'AACCI' },
  { name: 'Virtual Height IT', abbr: 'VHIT' },
  { name: 'Coding Pro', abbr: 'CodingPro' },
]

// Duplicate for seamless marquee
const doubled = [...partners, ...partners]

export default function Partners() {
  return (
    <section className="py-16 bg-white border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 reveal">
        <div className="text-center">
          <span className="section-label">Industry Partners</span>
          <h2 className="mt-4 text-3xl lg:text-4xl font-bold font-display text-navy-900">
            Trusted by <span className="gradient-text">Leading Organisations</span>
          </h2>
          <p className="mt-3 text-gray-400 text-base">Collaborating with India&apos;s finest institutions and global technology giants.</p>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative marquee-wrapper">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex">
          <div className="marquee-track flex gap-6 animate-marquee whitespace-nowrap">
            {doubled.map((p, i) => (
              <PartnerCard key={`a-${i}`} name={p.name} abbr={p.abbr} />
            ))}
          </div>
          <div className="marquee-track flex gap-6 animate-marquee2 whitespace-nowrap absolute top-0 left-0">
            {doubled.map((p, i) => (
              <PartnerCard key={`b-${i}`} name={p.name} abbr={p.abbr} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function PartnerCard({ name, abbr }: { name: string; abbr: string }) {
  return (
    <div className="inline-flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-2xl px-6 py-3.5 hover:border-brand-200 hover:bg-brand-50 transition-colors duration-200 flex-shrink-0">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy-800 to-navy-950 flex items-center justify-center flex-shrink-0">
        <span className="text-white font-bold text-xs">{abbr.slice(0, 2)}</span>
      </div>
      <span className="font-semibold text-gray-700 text-sm whitespace-nowrap">{name}</span>
    </div>
  )
}
