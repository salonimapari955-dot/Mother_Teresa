import { Link } from 'react-router-dom'
import { Check, Heart } from 'lucide-react'
import { NGO_PROGRAMS } from '../constants/site'

function ProgramsPage() {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#e8f0ec] bg-gradient-to-b from-white to-[#f8faf9] py-12 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
            Our Initiatives
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#101f1a] sm:text-4xl lg:text-5xl">
            Programs Built With{' '}
            <span className="font-editorial font-semibold italic text-[#1a9c68]">
              Care &amp; Continuity
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4d5c56]">
            Explore our five active initiatives across education, hunger relief, senior care,
            medical support, and community welfare. Select any cause to direct your donation there.
          </p>
        </div>
      </section>

      {/* Alternating Editorial Photo Spreads */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl space-y-14 px-4 sm:px-6 sm:space-y-18 lg:px-10">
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
                      Support This Cause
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
