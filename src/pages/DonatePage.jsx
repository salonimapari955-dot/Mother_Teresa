import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowDown, Check, ChevronDown, ShieldCheck } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import DonationForm from '../components/donate/DonationForm'
import {
  DONATION_BENEFITS,
  DONATION_FAQS,
  DONATION_PROCESS_STEPS,
  SITE_NAME,
} from '../constants/site'

function DonatePage() {
  const [searchParams] = useSearchParams()
  const initialCause = searchParams.get('cause') || 'Where Needed Most'
  const [openFaq, setOpenFaq] = useState(0)

  const scrollToDonateSection = () => {
    const targetId =
      window.innerWidth <= 767 ? 'donate-form-card' : 'donate-section'
    const el = document.getElementById(targetId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div>
      {/* Hero Banner */}
      <section className="border-b border-[#eef3f0] bg-gradient-to-b from-white via-[#f9fcfb] to-[#e9f8f1]/50 py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d9ece3] bg-white px-4 py-1.5 text-xs font-semibold text-[#155738] shadow-sm">
            <ShieldCheck className="h-4 w-4 text-[#1a9c68]" />
            12A &amp; 80G Certified &bull; {SITE_NAME}
          </span>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#101f1a] sm:text-5xl">
            Small Contributions. <span className="text-[#1a9c68]">Big Changes.</span> Real Impact.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4d5c56]">
            Your contribution directly funds student education, nutritious food drives, senior
            citizen care, and essential medical assistance for communities in need.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3">
            <button
              type="button"
              onClick={scrollToDonateSection}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:opacity-95"
            >
              Proceed to Donation Form
              <ArrowDown className="h-4 w-4" />
            </button>
            <p className="text-xs font-medium text-[#7d8c86]">
              One-time or monthly options &bull; 80G tax benefit &bull; Official receipt
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Donation Form Section (matches reference lp-form-section) */}
      <section
        id="donate-section"
        className="border-b border-[#eaefec] bg-[#f8faf9] py-14 sm:py-16"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Left: Benefits */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-[#d9ece3] bg-[#f0faf6] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#155738]">
              Make a Difference
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#101f1a] sm:text-4xl">
              Your Support Can <span className="text-[#1a9c68]">Create Real Change</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4d5c56] sm:text-base">
              Your support helps {SITE_NAME} provide essential support, care, and opportunities to
              children, families, and communities in need.
            </p>

            <h3 className="mt-7 text-sm font-bold text-[#101f1a]">
              Your Donation Can Support:
            </h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {DONATION_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3 rounded-xl border border-[#e6efea] bg-white px-4 py-2.5 text-sm font-medium text-[#16241f]"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e9f8f1] text-[#1a9c68]">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Donation Form Card */}
          <div className="lg:col-span-6">
            <DonationForm key={initialCause} initialCause={initialCause} />
          </div>
        </div>
      </section>

      {/* What Happens After You Donate? */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            tag="Process"
            title="What Happens"
            accent="After You Donate?"
            subtitle="A simple, transparent journey from your contribution to real impact on the ground."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DONATION_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#e2e8e5] bg-white p-6 text-center shadow-sm"
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#3cc88f] to-[#1a7a50] text-base font-extrabold text-white">
                  {item.step}
                </div>
                <h3 className="mt-4 text-base font-bold text-[#101f1a]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4d5c56] sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="border-t border-[#eef3f0] bg-[#f8faf9] py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading
            tag="FAQ"
            title="Frequently Asked"
            accent="Questions"
            subtitle="Everything you need to know about donating, monthly plans, and 80G tax receipts."
          />

          <div className="mt-10 space-y-3">
            {DONATION_FAQS.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-[#e2e8e5] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#101f1a] transition hover:bg-[#f9fcfb]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#1a9c68] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#eef3f0] px-5 py-3.5 text-sm leading-relaxed text-[#4d5c56]">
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
