import { Link } from 'react-router-dom'
import { Award, CheckCircle2, Heart, ShieldCheck } from 'lucide-react'
import {
  CERTIFICATIONS_LIST,
  IMPACT_STATS,
  LEADERSHIP_TEAM,
  SITE_IMAGES,
  SITE_NAME,
  TRUST_NAME,
} from '../constants/site'

const HIGHLIGHTS = [
  {
    label: '01 / Kitchen & Nutrition',
    title: 'Separate Veg & Non-Veg Kitchens',
    description:
      'Separate Vegetarian and Non-Vegetarian kitchens and utensils ensure every resident’s preferences are respected. An in-house dietician designs and refreshes menus every 15 days, alongside vitamin supplements and syrups.',
  },
  {
    label: '02 / Inclusive Community',
    title: '100+ Members Living With Dignity',
    description:
      'Over 100 senior citizens (male and female)—including around 35 non-Catholic elders—share a warm, respectful community life on our green Virar campus near Rajodi Beach.',
  },
  {
    label: '03 / Clinical Readiness',
    title: '24/7 Nursing & Doctor on Call',
    description:
      'Dedicated Geriatric Units, Palliative Care Units, and an in-house ICU setup backed by 20+ full-time support staff and visiting doctors during working hours.',
  },
]

const MILESTONES = [
  {
    step: '1996',
    title: 'Shree Peter Memorial Trust Founded',
    detail:
      'Established to serve underserved communities across non-formal education, addiction recovery, and care for physically and mentally challenged individuals.',
  },
  {
    step: 'Virar Campus',
    title: '10-Acre Green Ashram Near Rajodi Beach',
    detail:
      'Acquired lush land on Satpala Rajodi Road, Virar West to build dedicated residential wings for aged, bedridden, and psychiatric care.',
  },
  {
    step: 'Clinical Care',
    title: 'Palliative, ICU & Geriatric Units',
    detail:
      'Added specialized care for paralysis, epilepsy, pre/post-operative recovery, and terminal illnesses with round-the-clock nursing.',
  },
  {
    step: 'Expansion',
    title: '40 New Rooms & 24/7 Campus Security',
    detail:
      'Expanding residential rooms for homeless elders brought by local authorities, alongside safety perimeter walls and CCTV monitoring.',
  },
]

function AboutPage() {
  return (
    <div>
      {/* Editorial Intro + Wide Campus Photo */}
      <section className="border-b border-[#e8f0ec] bg-gradient-to-b from-white to-[#f8faf9] py-12 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
                About {SITE_NAME}
              </p>
              <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#101f1a] sm:text-4xl lg:text-5xl">
                Serving elders with love and care{' '}
                <span className="font-editorial font-semibold italic text-[#1a9c68]">
                  since 1996.
                </span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#4d5c56]">
                An initiative of {TRUST_NAME}, Mother Teresa&apos;s Home for Elders in Virar,
                Mumbai has been a sanctuary for bedridden, paralyzed, mentally challenged, and
                homeless seniors for over two decades.
              </p>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#dceae3] bg-[#0b3326] shadow-lg shadow-emerald-950/5 sm:mt-10">
            <img
              src={SITE_IMAGES.eveningWalk}
              alt="Peaceful sunset walkway across the 10-acre Virar campus"
              className="aspect-[16/10] w-full object-cover sm:aspect-[16/8] lg:aspect-[21/8]"
            />
          </div>
        </div>
      </section>

      {/* Highlights of Old Age Home */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-8 md:grid-cols-3 lg:gap-12">
            {HIGHLIGHTS.map((item) => (
              <div key={item.title} className="border-t-2 border-[#3cc88f] pt-5">
                <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
                  {item.label}
                </p>
                <h2 className="mt-2 text-xl font-extrabold text-[#101f1a] sm:text-2xl">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4d5c56] sm:text-base">
                  {item.description}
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

      {/* Journey Timeline + Real Campus Photos */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
              Our Journey
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#101f1a] sm:text-3xl lg:text-4xl">
              Over two decades of{' '}
              <span className="font-editorial font-semibold italic text-[#1a9c68]">
                compassionate service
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

            {/* Leadership & Inspiration */}
            <div className="mt-10 rounded-2xl border border-[#e2e8e5] bg-[#f9fcfb] p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1a9c68]">
                Leadership &amp; Inspiration
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {LEADERSHIP_TEAM.map((person) => (
                  <div key={person.name}>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6b7c75]">
                      {person.role}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#101f1a]">{person.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-5 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#e2e8e5]">
              <img
                src={SITE_IMAGES.frontView}
                alt="Mother Teresa Home for Elders main entrance in Virar"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-[#e2e8e5]">
                <img
                  src={SITE_IMAGES.gardenPath}
                  alt="Green tree-lined garden path on campus"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#e2e8e5]">
                <img
                  src={SITE_IMAGES.campusGrounds}
                  alt="Open grounds and expansion area at Virar ashram"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Recognition */}
      <section className="border-t border-[#e8f0ec] bg-[#f8faf9] py-14 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-[#d9ece3] bg-white p-6 shadow-sm sm:p-10 lg:flex-row lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1a9c68]">
                <Award className="h-4 w-4" />
                Certifications &amp; Recognition
              </div>
              <h3 className="mt-2 text-2xl font-extrabold text-[#101f1a]">
                Recognized Social Welfare &amp; Elder Care Institution
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4d5c56]">
                {CERTIFICATIONS_LIST.map((cert) => (
                  <li key={cert} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1a9c68]" />
                    <span>{cert}</span>
                  </li>
                ))}
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1a9c68]" />
                  <span>Welcoming visitors &amp; CSR partners at our Virar West campus</span>
                </li>
              </ul>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:flex-row lg:w-auto lg:flex-col">
              <Link
                to="/donate#scan-to-donate"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:opacity-95"
              >
                <Heart className="h-4 w-4 fill-current" />
                Support Our Elders
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[#cce3d8] px-7 py-3 text-sm font-semibold text-[#155738] hover:bg-[#f0faf6]"
              >
                Visit or Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
