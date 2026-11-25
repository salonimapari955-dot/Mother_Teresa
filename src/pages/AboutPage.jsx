import { Link } from 'react-router-dom'
import { CheckCircle2, Heart, ShieldCheck } from 'lucide-react'
import { IMPACT_STATS, SITE_IMAGES, SITE_NAME } from '../constants/site'

const PILLARS = [
  {
    label: '01 / Mission',
    title: 'Practical, consistent care',
    description:
      'We run structured academic centres, weekly nutrition drives, senior care homes, and community medical camps—focused on showing up reliably rather than one-off charity.',
  },
  {
    label: '02 / Vision',
    title: 'Dignity without barriers',
    description:
      'A society where every child has books, mentors, and encouragement to learn, and no elderly citizen or struggling family feels forgotten.',
  },
  {
    label: '03 / Values',
    title: 'Transparency & empathy',
    description:
      'Every donation is accounted for with clear reporting and 12A & 80G documentation. Volunteers and donors stay connected directly to the people they help.',
  },
]

const MILESTONES = [
  {
    step: 'Year 1',
    title: 'Weekend Learning Circles',
    detail:
      'Started with a handful of volunteers teaching children on woven mats with donated notebooks and chalkboards.',
  },
  {
    step: 'Growing Roots',
    title: 'Daily Centres & Hunger Care',
    detail:
      'Expanded to structured weekday academic support alongside regular cooked-meal and ration drives for daily-wage families.',
  },
  {
    step: 'Expanding Care',
    title: 'Old Age Home & Med Aid Camps',
    detail:
      'Opened dedicated elder care support and began organizing free health checkup camps with volunteer doctors.',
  },
  {
    step: 'Today',
    title: '12A & 80G Certified Community Impact',
    detail:
      'Supported by hundreds of individuals and CSR partners working together for lasting grassroots change.',
  },
]

function AboutPage() {
  return (
    <div>
      {/* Editorial Intro + Wide Documentary Photo */}
      <section className="border-b border-[#e8f0ec] bg-gradient-to-b from-white to-[#f8faf9] py-12 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
                About {SITE_NAME}
              </p>
              <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#101f1a] sm:text-4xl lg:text-5xl">
                Built by everyday people who refused to{' '}
                <span className="font-editorial font-semibold italic text-[#1a9c68]">
                  look away.
                </span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#4d5c56]">
                We are students, working professionals, teachers, and families united by a simple
                belief: a little time and shared resources can rewrite someone&apos;s future.
              </p>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#dceae3] bg-[#0b3326] shadow-lg shadow-emerald-950/5 sm:mt-10">
            <img
              src={SITE_IMAGES.volunteersCommunity}
              alt="Our volunteers packing books and clothes for community distribution"
              className="aspect-[16/10] w-full object-cover sm:aspect-[16/8] lg:aspect-[21/8]"
            />
          </div>
        </div>
      </section>

      {/* Editorial 3-Column Mission / Vision / Values */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-8 md:grid-cols-3 lg:gap-12">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="border-t-2 border-[#3cc88f] pt-5">
                <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
                  {pillar.label}
                </p>
                <h2 className="mt-2 text-xl font-extrabold text-[#101f1a] sm:text-2xl">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4d5c56] sm:text-base">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Strip */}
      <section className="border-y border-[#d9ece3] bg-[#f0faf6]">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-10">
          {IMPACT_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`border-[#cce3d8] px-4 py-7 text-center sm:px-6 sm:py-10 ${
                idx < 2 ? 'border-b lg:border-b-0' : ''
              } ${idx % 2 === 0 ? 'border-r' : ''} ${
                idx < 3 ? 'lg:border-r' : 'lg:border-r-0'
              }`}
            >
              <p className="text-2xl font-extrabold text-[#155738] sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#4d5c56] sm:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Journey Timeline + Field Photos */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
              Our Journey
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#101f1a] sm:text-3xl lg:text-4xl">
              How small steps grew into{' '}
              <span className="font-editorial font-semibold italic text-[#1a9c68]">
                steady change
              </span>
            </h2>

            <ol className="mt-8 space-y-7 border-l-2 border-[#d9ece3] pl-6">
              {MILESTONES.map((item) => (
                <li key={item.title} className="relative">
                  <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#1a9c68] ring-2 ring-[#b8e8d0]" />
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1a9c68]">
                    {item.step}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#101f1a]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4d5c56]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid gap-5 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#e2e8e5]">
              <img
                src={SITE_IMAGES.donateImpact}
                alt="Students writing in notebooks in a bright sunlit classroom"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-[#e2e8e5]">
                <img
                  src={SITE_IMAGES.elderCelebration}
                  alt="Senior citizens celebrating joyfully with volunteers"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#e2e8e5]">
                <img
                  src={SITE_IMAGES.medicalCamp}
                  alt="Doctor checking patient at community medical camp"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency & 80G Banner */}
      <section className="border-t border-[#e8f0ec] bg-[#f8faf9] py-14 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-[#d9ece3] bg-white p-6 shadow-sm sm:p-10 lg:flex-row lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1a9c68]">
                <ShieldCheck className="h-4 w-4" />
                Trust &amp; Accountability
              </div>
              <h3 className="mt-2 text-2xl font-extrabold text-[#101f1a]">
                12A &amp; 80G Certified for Tax-Exempt Giving
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4d5c56]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1a9c68]" />
                  <span>Official donation receipts provided for every contribution</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1a9c68]" />
                  <span>Direct allocation toward verified on-ground programs</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1a9c68]" />
                  <span>Open for CSR partnerships and weekend volunteering</span>
                </li>
              </ul>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:flex-row lg:w-auto lg:flex-col">
              <Link
                to="/donate#scan-to-donate"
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
        </div>
      </section>
    </div>
  )
}

export default AboutPage
