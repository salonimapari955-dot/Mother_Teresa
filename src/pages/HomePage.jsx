import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  HandHeart,
  Heart,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  Utensils,
} from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import { IMPACT_STATS, NGO_PROGRAMS, SITE_NAME } from '../constants/site'

const PROGRAM_ICONS = {
  education: BookOpen,
  'hunger-care': Utensils,
  'old-age-care': HeartHandshake,
  'med-aid': Stethoscope,
  'community-welfare': Users,
}

const HELP_OPTIONS = [
  {
    title: 'Make a Donation',
    description:
      'Support education, daily meals, healthcare, or senior care with a one-time or monthly contribution.',
    cta: 'Donate Now',
    to: '/donate',
    icon: Heart,
  },
  {
    title: 'Support a Program',
    description:
      'Choose a specific initiative—from student learning centres to medical aid—that aligns with your heart.',
    cta: 'Explore Programs',
    to: '/programs',
    icon: Sparkles,
  },
  {
    title: 'Volunteer & Partner',
    description:
      'Share 2 hours a week, collaborate for CSR programs, or organize a local collection drive with us.',
    cta: 'Get Involved',
    to: '/contact',
    icon: HandHeart,
  },
]

function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#eef3f0] bg-gradient-to-b from-white via-[#f9fcfb] to-[#f0faf6]/60 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d9ece3] bg-white px-4 py-1.5 text-xs font-semibold text-[#155738] shadow-sm">
              <ShieldCheck className="h-4 w-4 text-[#1a9c68]" />
              12A &amp; 80G Certified Non-Profit Organization
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-[#101f1a] sm:text-5xl">
              Small Contributions.{' '}
              <span className="text-[#1a9c68]">Big Changes.</span> Real Impact.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4d5c56] sm:text-lg">
              {SITE_NAME} works to create equal opportunities for all by supporting underserved
              children&apos;s education, nutritious food drives, senior citizen care, and community
              healthcare.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/donate"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-7 py-3.5 text-base font-bold text-white shadow-md transition hover:opacity-95"
              >
                <Heart className="h-4 w-4 fill-current" />
                Donate Now
              </Link>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 rounded-full border border-[#cce3d8] bg-white px-6 py-3.5 text-base font-semibold text-[#155738] transition hover:border-[#3cc88f] hover:bg-[#f0faf6]"
              >
                Explore Programs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#6b7c75]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#1a9c68]" />
                Secure Online Donations
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#1a9c68]" />
                80G Tax Exemption Receipt
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#1a9c68]" />
                100% Transparent Reporting
              </span>
            </div>
          </div>

          {/* Highlight Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#d9ece3] bg-white p-7 shadow-lg shadow-emerald-950/5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1a9c68]">
                Our Promise
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#101f1a]">
                From 168 hours in a week, all we ask is 2 hours — or a small gift of care.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4d5c56]">
                Every contribution—whether ₹100 or ₹4,500—directly supports structured classrooms,
                warm meals, medical equipment, and dignified shelter for those who need it most.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3.5">
                {IMPACT_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#e6f2ec] bg-[#f8faf9] p-3.5"
                  >
                    <p className="text-xl font-extrabold text-[#1a7a50]">{stat.value}</p>
                    <p className="mt-0.5 text-xs font-medium text-[#4d5c56]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              tag="Who We Are"
              title="Equal Opportunities"
              accent="For All"
              subtitle="We are a community-driven foundation committed to creating a carefree, dignified, and hopeful future by tackling illiteracy, hunger, and lack of essential care."
            />
            <p className="mt-4 text-sm leading-relaxed text-[#4d5c56]">
              Through grassroots learning centres, regular food distribution drives, elder care
              homes, and medical camps, we bridge the gap between compassionate donors and
              communities striving for a better tomorrow.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#1a9c68] hover:underline"
            >
              Read More About Our Journey
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#e2e8e5] bg-[#f9fcfb] p-6">
              <p className="text-sm font-bold text-[#155738]">Our Mission</p>
              <p className="mt-2 text-sm leading-relaxed text-[#4d5c56]">
                Empower disadvantaged children and families with holistic education, nutrition, and
                mentorship so every individual can thrive.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e2e8e5] bg-[#f9fcfb] p-6">
              <p className="text-sm font-bold text-[#155738]">Our Vision</p>
              <p className="mt-2 text-sm leading-relaxed text-[#4d5c56]">
                A compassionate society where no child is deprived of learning and no senior citizen
                or family faces hardship alone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Programs */}
      <section className="border-y border-[#eef3f0] bg-[#f8faf9] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            tag="Our Initiatives"
            title="Causes Your Support"
            accent="Makes Possible"
            subtitle="Explore the on-ground programs running every week with the help of donors and volunteers."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {NGO_PROGRAMS.map((program) => {
              const Icon = PROGRAM_ICONS[program.id] || Heart
              return (
                <article
                  key={program.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#e2e8e5] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#9adcc0]"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f0faf6] text-[#1a9c68]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#101f1a]">{program.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4d5c56]">
                      {program.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#eef3f0] pt-4">
                    <Link
                      to={`/donate?cause=${encodeURIComponent(program.category)}`}
                      className="text-sm font-bold text-[#1a9c68] hover:underline"
                    >
                      Support Cause
                    </Link>
                    <Link
                      to="/programs"
                      className="text-xs font-semibold text-[#6b7c75] hover:text-[#101f1a]"
                    >
                      Learn more &rarr;
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* How You Can Help */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            tag="Get Involved"
            title="How Can You"
            accent="Help?"
            subtitle="Every action counts—whether you contribute financially, sponsor a program, or volunteer your time."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {HELP_OPTIONS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="flex flex-col justify-between rounded-2xl border border-[#e2e8e5] bg-white p-7 shadow-sm"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e9f8f1] text-[#1a7a50]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-[#101f1a]">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4d5c56]">
                      {item.description}
                    </p>
                  </div>
                  <Link
                    to={item.to}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#1a9c68] hover:underline"
                  >
                    {item.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-gradient-to-r from-[#0b3326] to-[#155738] py-14 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Your Small Contribution Can Create A Big Impact
            </h2>
            <p className="mt-2 max-w-xl text-sm text-emerald-100/85">
              Donate today and help fund education, food drives, healthcare assistance, and old age
              care. All donations qualify for 80G tax benefits.
            </p>
          </div>
          <Link
            to="/donate"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#3cc88f] px-7 py-3.5 text-base font-bold text-[#0b3326] shadow-md transition hover:bg-[#32b57f]"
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
