import { Link } from 'react-router-dom'
import { Check, Heart, Home, ShieldCheck, Stethoscope, Users } from 'lucide-react'
import { NGO_PROGRAMS, SITE_NAME } from '../constants/site'

const FACILITY_PILLARS = [
  {
    icon: Stethoscope,
    title: 'Medical Support',
    detail:
      'Doctor available on premises during working hours and trained nursing staff present 24 hours a day.',
  },
  {
    icon: Home,
    title: 'Proper Living Space',
    detail:
      'Single and double self-contained living units designed for comfort, safety, and assisted mobility.',
  },
  {
    icon: Users,
    title: 'Dedicated 20+ Team',
    detail:
      'Full-time caregivers, nurses, kitchen team, and attendants serving residents with warmth.',
  },
  {
    icon: ShieldCheck,
    title: 'Love & Happiness',
    detail:
      'Chapel, prayer hall, yoga/meditation space, indoor games, and festive birthday celebrations.',
  },
]

function ProgramsPage() {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#e8f0ec] bg-gradient-to-b from-white to-[#f8faf9] py-12 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
            Care Services &amp; Facilities
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#101f1a] sm:text-4xl lg:text-5xl">
            Specialized Care Built for{' '}
            <span className="font-editorial font-semibold italic text-[#1a9c68]">
              Comfort &amp; Recovery
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4d5c56]">
            {SITE_NAME} combines medical readiness—ICU, geriatric, and psychiatric care units—with
            a peaceful residential campus in Virar West.
          </p>
        </div>
      </section>

      {/* 4 Facility Pillars */}
      <section className="border-b border-[#eef3f0] bg-white py-10 sm:py-12">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10">
          {FACILITY_PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#e6efea] bg-[#fafdfc] p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e9f8f1] text-[#1a7a50]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-3.5 text-base font-bold text-[#101f1a]">{pillar.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4d5c56] sm:text-sm">
                  {pillar.detail}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Alternating Editorial Care Spreads */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl space-y-14 px-4 sm:space-y-18 sm:px-6 lg:px-10">
          {NGO_PROGRAMS.map((program, idx) => {
            const reverse = idx % 2 === 1
            return (
              <article
                key={program.id}
                className="grid items-center gap-8 border-b border-[#eef3f0] pb-14 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-14 lg:pb-18"
              >
                <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="relative overflow-hidden rounded-2xl border border-[#dceae3] bg-[#f8faf9] shadow-sm">
                    <img
                      src={program.image}
                      alt={program.imageAlt}
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full bg-[#0b3326]/90 px-3.5 py-1 text-xs font-semibold text-[#3cc88f] backdrop-blur-xs">
                      {program.impactMetric}
                    </span>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
                    {program.subtitle}
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#101f1a] sm:text-3xl">
                    {program.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#4d5c56] sm:text-base">
                    {program.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {program.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm font-medium text-[#16241f]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e9f8f1] text-[#1a9c68]">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <Link
                      to={`/donate?cause=${encodeURIComponent(program.category)}#scan-to-donate`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95 sm:w-auto"
                    >
                      <Heart className="h-4 w-4 fill-current" />
                      Sponsor This Care
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default ProgramsPage
