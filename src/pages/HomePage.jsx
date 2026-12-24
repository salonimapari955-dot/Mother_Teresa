import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  ShieldCheck,
} from 'lucide-react'
import {
  IMPACT_STATS,
  NGO_PROGRAMS,
  SITE_IMAGES,
  SITE_MOTTO,
  SITE_NAME,
  TRUST_NAME,
} from '../constants/site'

const CAMPUS_GALLERY = [
  {
    image: SITE_IMAGES.servicesCelebration,
    alt: 'Nursing staff and elderly residents celebrating together with cake',
    title: 'Celebrating Every Milestone',
    caption: 'Birthday celebrations, music, and warm companionship with our 20+ care staff.',
  },
  {
    image: SITE_IMAGES.eveningWalk,
    alt: 'Paved evening walking path across the peaceful 10-acre Virar campus',
    title: '10-Acre Virar Campus',
    caption: 'Open coastal breeze and calm paved walkways near Rajodi Beach.',
  },
  {
    image: SITE_IMAGES.gardenPath,
    alt: 'Tree-shaded green garden walkway inside Mother Teresa Home Virar',
    title: 'Green, Peaceful Surroundings',
    caption: 'Lush trees and quiet outdoor seating areas for fresh air and relaxation.',
  },
  {
    image: SITE_IMAGES.elderPortrait,
    alt: 'Smiling senior citizen cared for at Mother Teresa Home for Elders',
    title: 'Shelter for Homeless Elders',
    caption: '15+ abandoned seniors brought by local authorities given a loving permanent home.',
  },
]

function HomePage() {
  const [activeProgramId, setActiveProgramId] = useState(NGO_PROGRAMS[0].id)
  const activeProgram =
    NGO_PROGRAMS.find((p) => p.id === activeProgramId) || NGO_PROGRAMS[0]

  return (
    <div>
      {/* Editorial Split Hero */}
      <section className="relative overflow-hidden border-b border-[#e8f0ec] bg-gradient-to-b from-white via-[#fafdfc] to-[#f0faf6]/70 py-10 sm:py-16 lg:py-20">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d9ece3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#155738] shadow-xs">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#1a9c68]" />
              <span>{TRUST_NAME} (Est. 1996) &bull; Virar, Mumbai</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#101f1a] sm:text-4xl lg:text-5xl">
              Dignified Elder,{' '}
              <span className="font-editorial font-semibold italic text-[#1a9c68]">
                Palliative &amp; Mental Health
              </span>{' '}
              Care.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4d5c56] sm:text-[17px]">
              {SITE_NAME} in Virar West cares for 100+ bedridden, paralyzed, mentally challenged,
              and elderly residents on a serene 10-acre green campus—with 24/7 trained nursing,
              in-house ICU &amp; geriatric units, and doctor on call.
            </p>

            <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <Link
                to="/donate#scan-to-donate"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-7 py-3.5 text-base font-bold text-white shadow-md shadow-emerald-900/15 transition hover:opacity-95 sm:w-auto"
              >
                <Heart className="h-4 w-4 fill-current" />
                Donate Now
              </Link>
              <Link
                to="/programs"
                className="inline-flex items-center justify-center gap-1.5 py-2 text-sm font-bold text-[#155738] underline decoration-[#3cc88f] decoration-2 underline-offset-4 transition hover:text-[#1a9c68]"
              >
                Explore our care services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-4 border-t border-[#e5efe9] pt-6">
              <div className="flex shrink-0 -space-x-2.5">
                <img
                  src={SITE_IMAGES.sittingArea}
                  alt="Residents in the courtyard"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                />
                <img
                  src={SITE_IMAGES.servicesCelebration}
                  alt="Care staff and residents celebrating"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                />
                <img
                  src={SITE_IMAGES.joyMoments}
                  alt="Smiling residents and caregivers"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                />
              </div>
              <p className="text-xs leading-snug text-[#4d5c56]">
                <strong className="block text-sm text-[#101f1a]">
                  &ldquo;{SITE_MOTTO}&rdquo;
                </strong>
                25+ years serving elders in Virar near Rajodi Beach
              </p>
            </div>
          </div>

          {/* Layered Campus Photo Collage */}
          <div className="relative lg:col-span-6 lg:pb-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#dceae3] bg-[#0b3326] shadow-xl shadow-emerald-950/10">
              <img
                src={SITE_IMAGES.frontView}
                alt="Mother Teresa Home for Elders campus building in Virar West"
                className="aspect-[16/10] w-full object-cover sm:aspect-[16/11]"
              />
              <div className="bg-gradient-to-t from-[#0b3326] via-[#0b3326]/75 to-transparent px-5 pb-5 pt-10 text-white sm:absolute sm:inset-x-0 sm:bottom-0 sm:px-6 sm:pt-14">
                <p className="font-editorial text-sm italic text-[#8ef0c7] sm:text-lg">
                  &ldquo;Smile is the curve that sets everything straight.&rdquo;
                </p>
                <p className="mt-1 text-xs text-emerald-100/80">
                  Satpala Rajodi Road, Virar West &bull; 10-Acre Senior Care Campus
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3.5 rounded-xl border border-[#d9ece3] bg-white p-3.5 shadow-md lg:absolute lg:-bottom-2 lg:-left-6 lg:mt-0 lg:max-w-xs lg:shadow-lg">
              <img
                src={SITE_IMAGES.joyMoments}
                alt="Happy moments with residents and caregivers"
                className="h-14 w-16 shrink-0 rounded-lg object-cover"
              />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1a9c68]">
                  24/7 Assisted Living
                </p>
                <p className="mt-0.5 text-xs font-semibold leading-snug text-[#101f1a]">
                  In-house ICU, Geriatric &amp; Palliative Care Units with nursing staff.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive Stats Bar */}
      <section className="border-b border-[#e8f0ec] bg-white">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-10">
          {IMPACT_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`border-[#eef3f0] px-4 py-6 text-center sm:px-6 sm:py-8 ${
                idx < 2 ? 'border-b lg:border-b-0' : ''
              } ${idx % 2 === 0 ? 'border-r' : ''} ${
                idx < 3 ? 'lg:border-r' : 'lg:border-r-0'
              }`}
            >
              <p className="text-2xl font-extrabold tracking-tight text-[#155738] sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#6b7c75] sm:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Story Split Section */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#e2e8e5] shadow-xs">
              <img
                src={SITE_IMAGES.sittingArea}
                alt="Elderly residents spending time together in the Virar courtyard"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
              About Our Home
            </p>
            <h2 className="mt-2.5 text-2xl font-extrabold leading-snug tracking-tight text-[#101f1a] sm:text-3xl lg:text-4xl">
              Serving those who need{' '}
              <span className="font-editorial font-semibold italic text-[#1a9c68]">
                care &amp; shelter most.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4d5c56]">
              Founded under {TRUST_NAME} in 1996, Mother Teresa&apos;s Home for Elders supports over
              100 senior citizens—male and female, including ~35 non-Catholic residents—who are
              bedridden, semi-bedridden, paralyzed, or living with mental and physical illnesses.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4d5c56] sm:text-base">
              We maintain separate Vegetarian and Non-Vegetarian kitchens with dedicated utensils,
              an in-house dietician who updates meal plans every 15 days, and 24-hour nursing
              support so our elders spend their second innings with dignity and joy.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#cce3d8] bg-[#f8faf9] px-5 py-2.5 text-sm font-bold text-[#155738] transition hover:border-[#3cc88f] hover:bg-[#f0faf6]"
              >
                Read Our Story
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="text-sm font-semibold text-[#4d5c56] hover:text-[#1a9c68]"
              >
                Visit our Virar campus &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Care Verticals Spotlight */}
      <section className="border-y border-[#e8f0ec] bg-[#f8faf9] py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
                Specialized Care Verticals
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#101f1a] sm:text-3xl lg:text-4xl">
                Comprehensive care{' '}
                <span className="font-editorial font-semibold italic text-[#1a9c68]">
                  under one roof
                </span>
              </h2>
            </div>
            <Link
              to="/programs"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#155738] hover:text-[#1a9c68]"
            >
              View all care services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile & Tablet Pill Tabs */}
          <div className="mt-7 flex flex-wrap gap-2 lg:hidden">
            {NGO_PROGRAMS.map((program) => {
              const isActive = program.id === activeProgram.id
              return (
                <button
                  key={program.id}
                  type="button"
                  onClick={() => setActiveProgramId(program.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    isActive
                      ? 'border-[#1a7a50] bg-[#1a7a50] text-white shadow-xs'
                      : 'border-[#dce4e0] bg-white text-[#16241f] hover:border-[#9adcc0]'
                  }`}
                >
                  {program.title}
                </button>
              )
            })}
          </div>

          {/* Desktop 5/7 Split + Feature Card */}
          <div className="mt-6 grid gap-8 lg:mt-10 lg:grid-cols-12">
            <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:gap-3">
              {NGO_PROGRAMS.map((program) => {
                const isActive = program.id === activeProgram.id
                return (
                  <button
                    key={program.id}
                    type="button"
                    onClick={() => setActiveProgramId(program.id)}
                    className={`group flex items-center justify-between rounded-xl border px-5 py-4 text-left transition ${
                      isActive
                        ? 'border-[#1a7a50] bg-white shadow-md shadow-emerald-950/5'
                        : 'border-[#e2e8e5] bg-white/75 hover:border-[#9adcc0] hover:bg-white'
                    }`}
                  >
                    <div>
                      <p
                        className={`text-xs font-bold uppercase tracking-wider ${
                          isActive ? 'text-[#1a9c68]' : 'text-[#6b7c75]'
                        }`}
                      >
                        {program.impactMetric}
                      </p>
                      <p className="mt-0.5 text-base font-bold text-[#101f1a]">
                        {program.title}
                      </p>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isActive
                          ? 'translate-x-0.5 text-[#1a9c68]'
                          : 'text-[#9aa5a0] group-hover:translate-x-0.5'
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#dceae3] bg-white shadow-sm lg:col-span-7">
              <div className="relative h-56 overflow-hidden sm:h-72 lg:h-80">
                <img
                  src={activeProgram.image}
                  alt={activeProgram.imageAlt}
                  className="h-full w-full object-cover transition duration-500"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#0b3326]/90 px-3.5 py-1 text-xs font-semibold text-[#3cc88f] backdrop-blur-xs">
                  {activeProgram.subtitle}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-extrabold text-[#101f1a] sm:text-2xl">
                    {activeProgram.title}
                  </h3>
                  <span className="text-xs font-bold text-[#1a9c68] lg:hidden">
                    {activeProgram.impactMetric}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#4d5c56] sm:text-base">
                  {activeProgram.description}
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {activeProgram.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#16241f]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e9f8f1] text-[#1a9c68]">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#eef3f0] pt-5">
                  <Link
                    to={`/donate?cause=${encodeURIComponent(activeProgram.category)}#scan-to-donate`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:opacity-95 sm:w-auto"
                  >
                    <Heart className="h-4 w-4 fill-current" />
                    Sponsor This Care
                  </Link>
                  <Link
                    to="/programs"
                    className="text-xs font-bold uppercase tracking-wider text-[#4d5c56] hover:text-[#1a9c68]"
                  >
                    Full Service Details &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus & Resident Moments 4-Photo Gallery */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
                Life at Virar Campus
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#101f1a] sm:text-3xl">
                Inside {SITE_NAME}
              </h2>
            </div>
            <Link
              to="/donate#scan-to-donate"
              className="text-sm font-bold text-[#1a9c68] hover:underline"
            >
              Support our elders today &rarr;
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {CAMPUS_GALLERY.map((card) => (
              <figure
                key={card.title}
                className="group overflow-hidden rounded-2xl border border-[#e2e8e5] bg-white shadow-xs"
              >
                <div className="overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-4">
                  <p className="text-sm font-bold text-[#101f1a]">{card.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#6b7c75]">{card.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Forest-Green CTA Band */}
      <section className="bg-gradient-to-r from-[#0b3326] to-[#155738] py-12 text-white sm:py-14">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-10">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              &ldquo;Giving is not just about making a donation. It is about making a difference.&rdquo;
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-emerald-100/85">
              Help us cover daily meals, medicines, nursing care, and shelter for 100+ elders in
              Virar, Mumbai.
            </p>
          </div>
          <Link
            to="/donate#scan-to-donate"
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#3cc88f] px-8 py-3.5 text-base font-bold text-[#0b3326] shadow-md transition hover:bg-[#32b57f] sm:w-auto"
          >
            <Heart className="h-4 w-4 fill-current" />
            Donate Now
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage
