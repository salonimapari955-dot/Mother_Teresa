import { Link } from 'react-router-dom'
import {
  BookOpen,
  Check,
  Heart,
  HeartHandshake,
  Stethoscope,
  Users,
  Utensils,
} from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import { NGO_PROGRAMS } from '../constants/site'

const PROGRAM_ICONS = {
  education: BookOpen,
  'hunger-care': Utensils,
  'old-age-care': HeartHandshake,
  'med-aid': Stethoscope,
  'community-welfare': Users,
}

function ProgramsPage() {
  return (
    <div>
      <section className="border-b border-[#eef3f0] bg-gradient-to-b from-white to-[#f8faf9] py-14 sm:py-18">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <SectionHeading
            tag="Our Programs"
            title="On-Ground Initiatives"
            accent="Creating Lasting Change"
            subtitle="Choose any cause below to learn how we serve communities—or click Support This Cause to direct your donation specifically to that program."
          />
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          {NGO_PROGRAMS.map((program) => {
            const Icon = PROGRAM_ICONS[program.id] || Heart
            return (
              <article
                key={program.id}
                className="grid gap-8 rounded-2xl border border-[#e2e8e5] bg-white p-7 shadow-sm sm:p-9 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e9f8f1] text-[#1a7a50]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#1a9c68]">
                        {program.subtitle}
                      </p>
                      <h3 className="text-2xl font-extrabold text-[#101f1a]">{program.title}</h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#4d5c56] sm:text-base">
                    {program.description}
                  </p>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
                    {program.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 rounded-xl bg-[#f8faf9] p-3 text-xs font-medium text-[#16241f]"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#3cc88f] text-white">
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col items-start gap-3 border-t border-[#eef3f0] pt-5 lg:col-span-4 lg:items-end lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <p className="text-xs font-medium text-[#6b7c75] lg:text-right">
                    Direct your contribution to this initiative with an 80G tax receipt.
                  </p>
                  <Link
                    to={`/donate?cause=${encodeURIComponent(program.category)}`}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95"
                  >
                    <Heart className="h-4 w-4 fill-current" />
                    Support This Cause
                  </Link>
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
