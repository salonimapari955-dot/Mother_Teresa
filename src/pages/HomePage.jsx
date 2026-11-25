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
  SITE_NAME,
} from '../constants/site'

const FIELD_GALLERY = [
  {
    image: SITE_IMAGES.schoolKits,
    alt: 'Schoolchildren holding new backpacks and notebooks',
    title: 'School Kit Distributions',
    caption: 'Backpacks, textbooks, and stationery delivered before every term.',
  },
  {
    image: SITE_IMAGES.elderCelebration,
    alt: 'Elderly residents celebrating with volunteers in a sunlit hall',
    title: 'Festive Elder Care Gatherings',
    caption: 'Joyful community celebrations that keep our seniors connected.',
  },
  {
    image: SITE_IMAGES.skillWorkshop,
    alt: 'Women learning tailoring skills at a vocational centre',
    title: "Women's Vocational Training",
    caption: 'Practical tailoring and craft workshops building financial independence.',
  },
  {
    image: SITE_IMAGES.donateImpact,
    alt: 'Rural schoolchildren writing in open notebooks at a wooden desk',
    title: 'Daily Classroom Learning',
    caption: 'Consistent weekday guidance for students from primary to high school.',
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
              <span>12A &amp; 80G Certified &bull; Registered Indian NGO</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#101f1a] sm:text-4xl lg:text-5xl">
              Small Contributions.{' '}
              <span className="font-editorial font-semibold italic text-[#1a9c68]">
                Big Changes.
              </span>{' '}
              Real Impact.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4d5c56] sm:text-[17px]">
              At {SITE_NAME}, every notebook handed to a student, every warm meal served, and every
              evening spent with our seniors is made possible by ordinary people choosing to care.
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
                See our work on the ground
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-4 border-t border-[#e5efe9] pt-6">
              <div className="flex shrink-0 -space-x-2.5">
                <img
                  src={SITE_IMAGES.foodDrive}
                  alt="Food drive volunteers"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                />
                <img
                  src={SITE_IMAGES.elderCare}
                  alt="Senior care courtyard"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                />
                <img
                  src={SITE_IMAGES.medicalCamp}
                  alt="Community health camp"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover"
                />
              </div>
              <p className="text-xs leading-snug text-[#4d5c56]">
                <strong className="block text-sm text-[#101f1a]">
                  Trusted by hundreds of recurring donors
                </strong>
                80G tax exemption receipts &amp; transparent program updates
              </p>
            </div>
          </div>

          {/* Layered Natural Photo Collage */}
          <div className="relative lg:col-span-6 lg:pb-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#dceae3] bg-[#0b3326] shadow-xl shadow-emerald-950/10">
              <img
                src={SITE_IMAGES.heroEducation}
                alt="Children studying at our community learning centre"
                className="aspect-[16/10] w-full object-cover sm:aspect-[16/11]"
              />
              <div className="bg-gradient-to-t from-[#0b3326] via-[#0b3326]/75 to-transparent px-5 pb-5 pt-10 text-white sm:absolute sm:inset-x-0 sm:bottom-0 sm:px-6 sm:pt-14">
                <p className="font-editorial text-sm italic text-[#8ef0c7] sm:text-lg">
                  &ldquo;Every child can learn—just not on the same day or in the same way.&rdquo;
                </p>
                <p className="mt-1 text-xs text-emerald-100/80">
                  Community Learning Centre &bull; Daily academic support &amp; mentoring
                </p>
              </div>
            </div>

            {/* Overlapping field card on desktop; clean stacked card on mobile/tablet */}
            <div className="mt-4 flex items-center gap-3.5 rounded-xl border border-[#d9ece3] bg-white p-3.5 shadow-md lg:absolute lg:-bottom-2 lg:-left-6 lg:mt-0 lg:max-w-xs lg:shadow-lg">
              <img
                src={SITE_IMAGES.schoolKits}
                alt="Students holding school backpacks"
                className="h-14 w-16 shrink-0 rounded-lg object-cover"
              />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1a9c68]">
                  Active Weekly Drive
                </p>
                <p className="mt-0.5 text-xs font-semibold leading-snug text-[#101f1a]">
                  Warm nutritious meals &amp; school kits distributed every week.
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

      {/* Story Split Section (Distinct Mentoring Photo) */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#e2e8e5] shadow-xs">
              <img
                src={SITE_IMAGES.storyMentoring}
                alt="Volunteer reading a storybook with a smiling young schoolgirl"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
              Why We Started
            </p>
            <h2 className="mt-2.5 text-2xl font-extrabold leading-snug tracking-tight text-[#101f1a] sm:text-3xl lg:text-4xl">
              From 168 hours in a week, all we ask is{' '}
              <span className="font-editorial font-semibold italic text-[#1a9c68]">
                2 hours of care.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4d5c56]">
              What began as a small circle of friends teaching children on weekends has grown into
              a dedicated community effort. Today, our volunteers and supporters run structured
              classrooms, weekly food drives, senior care homes, and neighbourhood health camps.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4d5c56] sm:text-base">
              Whether you contribute ₹250 toward meals or join us on a Sunday morning, your
              presence turns good intentions into real dignity on the ground.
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
                Volunteer with us &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Program Spotlight */}
      <section className="border-y border-[#e8f0ec] bg-[#f8faf9] py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
                On-Ground Work
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#101f1a] sm:text-3xl lg:text-4xl">
                Five ways your support{' '}
                <span className="font-editorial font-semibold italic text-[#1a9c68]">
                  reaches people
                </span>
              </h2>
            </div>
            <Link
              to="/programs"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#155738] hover:text-[#1a9c68]"
            >
              View all programs
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile & Tablet Compact Pill Tabs */}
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

          {/* Desktop 5/7 Split + Shared Feature Panel */}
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
                    Support {activeProgram.title}
                  </Link>
                  <Link
                    to="/programs"
                    className="text-xs font-bold uppercase tracking-wider text-[#4d5c56] hover:text-[#1a9c68]"
                  >
                    Full Program Details &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Field Moments 4-Photo Gallery Strip (All Distinct Photos) */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
                From The Field
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#101f1a] sm:text-3xl">
                Real moments made possible by your kindness
              </h2>
            </div>
            <Link
              to="/donate#scan-to-donate"
              className="text-sm font-bold text-[#1a9c68] hover:underline"
            >
              Contribute today &rarr;
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {FIELD_GALLERY.map((card) => (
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
              Even ₹250 can put warm meals and hope on someone&apos;s table today.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-emerald-100/85">
              Choose a one-time gift or a monthly plan and receive an official 80G tax receipt.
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
