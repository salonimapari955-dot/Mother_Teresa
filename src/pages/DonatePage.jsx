import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowDown, ArrowRight, Check, ChevronDown, Mail, Phone, ShieldCheck } from 'lucide-react'
// import DonationForm from '../components/donate/DonationForm'
import ScanToDonateCard from '../components/donate/ScanToDonateCard'
import {
  DONATION_BENEFITS,
  DONATION_FAQS,
  DONATION_PROCESS_STEPS,
  DONATION_SPONSORSHIPS,
  SITE_CONTACT,
  SITE_IMAGES,
  SITE_NAME,
  TRUST_NAME,
} from '../constants/site'

function DonatePage() {
  const [searchParams] = useSearchParams()
  const initialCause = searchParams.get('cause') || 'Where Needed Most'
  const [openFaq, setOpenFaq] = useState(0)

  const scrollToQrScanner = () => {
    const el = document.getElementById('scan-to-donate')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div>
      {/* Hero Banner */}
      <section className="border-b border-[#eef3f0] bg-gradient-to-b from-white via-[#f9fcfb] to-[#e9f8f1]/50 py-12 sm:py-16">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d9ece3] bg-white px-4 py-1.5 text-xs font-semibold text-[#155738] shadow-xs">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#1a9c68]" />
              <span>{TRUST_NAME} &bull; Virar West, Mumbai</span>
            </span>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#101f1a] sm:text-4xl lg:text-5xl">
              Give With Love.{' '}
              <span className="font-editorial font-semibold italic text-[#1a9c68]">
                Bring Comfort
              </span>{' '}
              to Our Elders.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4d5c56]">
              Your support directly provides daily nutritious meals, medicines, 24/7 nursing care,
              and a safe home for 100+ elderly, bedridden, and homeless residents at {SITE_NAME}.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={scrollToQrScanner}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:opacity-95 sm:w-auto"
              >
                Scan QR Code to Donate
                <ArrowDown className="h-4 w-4" />
              </button>
              <span className="text-center text-xs font-medium text-[#7d8c86] sm:text-left">
                Instant UPI QR &bull; Sponsor groceries, medicines or birthdays
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#dceae3] bg-white shadow-md">
              <img
                src={SITE_IMAGES.servicesCelebration}
                alt="Elderly residents and nursing staff celebrating a birthday at Mother Teresa Home"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="flex items-center justify-between px-4 py-3 text-xs">
                <span className="font-bold text-[#101f1a]">Caring for 100+ elders daily</span>
                <span className="font-semibold text-[#1a9c68]">Virar West Campus</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Donation Section */}
      <section
        id="donate-section"
        className="border-b border-[#eaefec] bg-[#f8faf9] py-12 sm:py-16"
      >
        <div className="mx-auto grid w-full max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
          {/* Left: Sponsorship Options & Checklist */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
              Ways to Contribute
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#101f1a] sm:text-3xl lg:text-4xl">
              Your Kindness Supports{' '}
              <span className="font-editorial font-semibold italic text-[#1a9c68]">
                Every Elder&apos;s Care
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4d5c56] sm:text-base">
              Contribute any amount by scanning the QR code, or sponsor one of our recurring monthly
              needs at the Virar ashram:
            </p>

            {/* Real Sponsorship Needs from motherteresahome.org */}
            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {DONATION_SPONSORSHIPS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#dceae3] bg-white p-4 shadow-2xs"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1a9c68]">
                    {item.cost}
                  </p>
                  <h3 className="mt-1 text-sm font-extrabold text-[#101f1a]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4d5c56]">{item.detail}</p>
                </div>
              ))}
            </div>

            {/* Field Snapshot + Checklist */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#e2e8e5] bg-white">
              <img
                src={SITE_IMAGES.elderPortrait}
                alt="Senior resident cared for at Mother Teresa Home for Elders"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="p-5 sm:p-6">
                <h3 className="text-sm font-bold text-[#101f1a]">
                  Your Donation Helps Fund:
                </h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {DONATION_BENEFITS.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-xs font-medium text-[#16241f] sm:text-[13px]"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#e9f8f1] text-[#1a9c68]">
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Scan to Donate QR Card (DonationForm commented out for now) */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <ScanToDonateCard key={initialCause} initialCause={initialCause} />

            {/* Donation form kept commented out until online gateway integration is enabled:
            <DonationForm key={initialCause} initialCause={initialCause} />
            */}
          </div>
        </div>
      </section>

      {/* What Happens After You Donate? */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
              Process
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#101f1a] sm:text-3xl lg:text-4xl">
              What Happens After You Donate?
            </h2>
            <p className="mt-3 text-sm text-[#4d5c56] sm:text-base">
              A simple, direct process from scanning the QR code to supporting our elders in Virar.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-8">
            {DONATION_PROCESS_STEPS.map((item) => (
              <div key={item.step} className="border-t-2 border-[#3cc88f] pt-5">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#1a9c68]">
                  Step 0{item.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#101f1a]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4d5c56]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="border-t border-[#eef3f0] bg-[#f8faf9] py-14 sm:py-16">
        <div className="mx-auto grid w-full max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">FAQ</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#101f1a] sm:text-3xl lg:text-4xl">
              Frequently Asked{' '}
              <span className="font-editorial font-semibold italic text-[#1a9c68]">
                Questions
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4d5c56] sm:text-base">
              Everything you need to know about supporting {SITE_NAME}, visiting our Virar campus,
              and sponsoring groceries, medicines, or elder care.
            </p>

            <div className="mt-6 rounded-2xl border border-[#d9ece3] bg-white p-5 shadow-xs sm:p-6">
              <p className="text-sm font-bold text-[#101f1a]">Still have a question?</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4d5c56]">
                Reach out to our Virar or Borivali office for visits, admissions, or donation
                receipts.
              </p>
              <div className="mt-4 space-y-2 text-xs font-semibold text-[#155738]">
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#1a9c68]" />
                  <span>{SITE_CONTACT.phoneLines}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#1a9c68]" />
                  <span className="break-all">{SITE_CONTACT.email}</span>
                </p>
              </div>
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1a9c68] hover:underline"
              >
                Contact our team
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {DONATION_FAQS.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-[#e2e8e5] bg-white shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#101f1a] transition hover:bg-[#f9fcfb] sm:px-6 sm:text-[15px]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#1a9c68] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#eef3f0] px-5 py-4 text-sm leading-relaxed text-[#4d5c56] sm:px-6">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

export default DonatePage
