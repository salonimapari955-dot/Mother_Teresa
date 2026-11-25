import { Link } from 'react-router-dom'
import { Award, CheckCircle2, Compass, Eye, Heart, ShieldCheck } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import { IMPACT_STATS, SITE_NAME } from '../constants/site'

const PILLARS = [
  {
    title: 'Our Mission',
    description:
      'To build structured educational support, hunger relief, healthcare assistance, and elder care programs that empower underserved individuals to live with dignity.',
    icon: Compass,
  },
  {
    title: 'Our Vision',
    description:
      'A compassionate and equitable society where every child has access to quality learning and every vulnerable family receives timely care and opportunity.',
    icon: Eye,
  },
  {
    title: 'Our Values',
    description:
      'Transparency, empathy, accountability, and grassroots collaboration guide every rupee spent and every hour volunteered across our initiatives.',
    icon: Award,
  },
]

const MILESTONES = [
  {
    phase: 'The Beginning',
    detail:
      'Started with a small group of passionate volunteers teaching children over weekends and organizing neighborhood food drives.',
  },
  {
    phase: 'Structured Learning Centres',
    detail:
      'Expanded into dedicated learning hubs offering regular academic lectures, mentoring, and school kit distribution.',
  },
  {
    phase: 'Elder Care & Healthcare Drives',
    detail:
      'Launched senior citizen support homes, preventive medical camps, and medical equipment aid for underserved families.',
  },
  {
    phase: 'Growing Community Impact',
    detail:
      'Partnering with individuals and CSR teams with 12A & 80G compliance to scale sustainable community welfare.',
  },
]

function AboutPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-[#eef3f0] bg-gradient-to-b from-white to-[#f8faf9] py-14 sm:py-18">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <SectionHeading
            tag="About Us"
            title="Building Hope Through"
            accent="Collective Action"
            subtitle={`${SITE_NAME} is a grassroots non-profit dedicated to education, hunger care, senior citizen welfare, and community upliftment.`}
          />
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#e2e8e5] bg-white p-7 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e9f8f1] text-[#1a7a50]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-[#101f1a]">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4d5c56]">
                    {pillar.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Impact Stats Strip */}
      <section className="border-y border-[#d9ece3] bg-[#f0faf6] py-12">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {IMPACT_STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-extrabold text-[#155738]">{stat.value}</p>
              <p className="mt-1 text-sm font-semibold text-[#4d5c56]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeading
            tag="Our Journey"
            title="Milestones of"
            accent="Service & Care"
            subtitle="How a shared commitment turned into ongoing on-ground programs."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {MILESTONES.map((item, idx) => (
              <div
                key={item.phase}
                className="rounded-2xl border border-[#e2e8e5] bg-[#f9fcfb] p-6"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1a9c68] text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#101f1a]">{item.phase}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4d5c56]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Compliance */}
      <section className="border-t border-[#eef3f0] bg-[#f8faf9] py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 rounded-2xl border border-[#d9ece3] bg-white p-8 shadow-sm sm:p-10 md:flex-row">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1a9c68]">
              <ShieldCheck className="h-4 w-4" />
              Trust &amp; Accountability
            </div>
            <h3 className="mt-2 text-2xl font-extrabold text-[#101f1a]">
              12A &amp; 80G Certified for Tax-Exempt Giving
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#4d5c56]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1a9c68]" />
                Official donation receipts provided for every contribution
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1a9c68]" />
                Direct allocation toward verified on-ground programs
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1a9c68]" />
                Open for CSR partnerships and volunteer engagement
              </li>
            </ul>
          </div>
          <div className="flex shrink-0 flex-col gap-3">
            <Link
              to="/donate"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:opacity-95"
            >
              <Heart className="h-4 w-4 fill-current" />
              Support Our Work
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full border border-[#cce3d8] px-7 py-3 text-sm font-semibold text-[#155738] hover:bg-[#f0faf6]"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
