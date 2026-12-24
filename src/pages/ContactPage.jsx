import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react'
import { GMB_MAPS_URL, SITE_CONTACT, SITE_IMAGES, SITE_NAME } from '../constants/site'
import { submitContactMessage } from '../services/donationService'

const INITIAL_FORM = {
  name: '',
  email: '',
  mobile: '',
  location: '',
  message: '',
}

function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [error, setError] = useState('')
  const [submittedTicket, setSubmittedTicket] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleanPhone = form.mobile.replace(/\D/g, '')
    if (!form.name.trim() || !form.email.trim() || cleanPhone.length < 10) {
      setError('Please enter your name, a valid email address, and a 10-digit mobile number.')
      return
    }
    if (!form.message.trim()) {
      setError('Please write your message before submitting.')
      return
    }

    const result = submitContactMessage({
      ...form,
      mobile: cleanPhone,
    })
    setSubmittedTicket(result)
    setForm(INITIAL_FORM)
  }

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#e8f0ec] bg-gradient-to-b from-white to-[#f8faf9] py-12 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#1a9c68]">
            Contact Us
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#101f1a] sm:text-4xl lg:text-5xl">
            Visit Our Virar Campus or{' '}
            <span className="font-editorial font-semibold italic text-[#1a9c68]">
              Reach Our Team
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4d5c56]">
            We welcome families, visitors, and supporters to visit {SITE_NAME} in Virar West and
            enjoy time with our elders, or inquire about admissions and donations.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid w-full max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
          {/* Campus Photo + Real GMB / Website Locations & Numbers */}
          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#dceae3] bg-white shadow-xs">
              <img
                src={SITE_IMAGES.gardenPath}
                alt="Green campus garden walkway at Mother Teresa Home Virar"
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 text-xs text-[#4d5c56]">
                <span>
                  <strong className="text-[#101f1a]">Virar West Campus:</strong> 10 acres near
                  Rajodi Beach
                </span>
                <a
                  href={GMB_MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#1a9c68] hover:underline"
                >
                  Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="divide-y divide-[#e8f0ec] rounded-2xl border border-[#e2e8e5] bg-white px-5 sm:px-6">
              <div className="flex items-start gap-3.5 py-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1a9c68]" />
                <div>
                  <h3 className="text-sm font-bold text-[#101f1a]">
                    Virar Campus (Old Age &amp; Care Home)
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4d5c56]">
                    {SITE_CONTACT.addressPrimary}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1a9c68]" />
                <div>
                  <h3 className="text-sm font-bold text-[#101f1a]">Mumbai Office (Borivali West)</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4d5c56]">
                    {SITE_CONTACT.addressSecondary}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6b7c75]">
                    Also at: {SITE_CONTACT.addressBorivaliBranch}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1a9c68]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6b7c75]">
                    Virar Office &amp; Hospital Lines
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#101f1a]">
                    {SITE_CONTACT.phoneLines}
                  </p>
                  <p className="text-xs font-semibold text-[#4d5c56]">
                    {SITE_CONTACT.phoneSecondary} &bull; Charitable Hospital:{' '}
                    {SITE_CONTACT.phoneHospital}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 py-4">
                <Mail className="h-5 w-5 shrink-0 text-[#1a9c68]" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6b7c75]">
                    Email Address
                  </p>
                  <p className="break-all text-sm font-bold text-[#101f1a]">
                    {SITE_CONTACT.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 py-4">
                <Clock className="h-5 w-5 shrink-0 text-[#1a9c68]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6b7c75]">
                    Visiting Hours
                  </p>
                  <p className="text-sm font-bold text-[#101f1a]">{SITE_CONTACT.hours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Leave a Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#e2e8e5] border-t-4 border-t-[#3cc88f] bg-white p-6 shadow-lg shadow-emerald-950/5 sm:p-9">
              <h2 className="text-2xl font-extrabold text-[#101f1a]">Expect a Call From Us?</h2>
              <p className="mt-1 text-sm text-[#6b7c75]">
                Write to us regarding elder care admissions, campus visits, birthday celebrations, or
                donations.
              </p>

              {submittedTicket ? (
                <div className="mt-6 rounded-2xl border border-[#b8e8d0] bg-[#f0faf6] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#1a9c68]" />
                    <div>
                      <h3 className="text-lg font-bold text-[#155738]">
                        Thank you, {submittedTicket.name}!
                      </h3>
                      <p className="mt-1 text-sm text-[#4d5c56]">
                        Your inquiry has been noted (Reference:{' '}
                        <strong className="text-[#101f1a]">{submittedTicket.ticketId}</strong>).
                        Our Virar team will get back to you shortly.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => setSubmittedTicket(null)}
                          className="rounded-lg bg-[#1a7a50] px-4 py-2 text-xs font-bold text-white hover:bg-[#155738]"
                        >
                          Send Another Message
                        </button>
                        <Link
                          to="/donate#scan-to-donate"
                          className="rounded-lg border border-[#b8e8d0] bg-white px-4 py-2 text-xs font-bold text-[#155738] hover:bg-[#e9f8f1]"
                        >
                          Scan to Donate
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {error && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                      {error}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#16241f]">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                        className="w-full rounded-xl border border-[#dce4e0] px-3.5 py-2.5 text-sm text-[#101f1a] focus:border-[#3cc88f] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#16241f]">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                        className="w-full rounded-xl border border-[#dce4e0] px-3.5 py-2.5 text-sm text-[#101f1a] focus:border-[#3cc88f] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#16241f]">
                        Your Mobile *
                      </label>
                      <input
                        type="tel"
                        name="mobile"
                        value={form.mobile}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        required
                        className="w-full rounded-xl border border-[#dce4e0] px-3.5 py-2.5 text-sm text-[#101f1a] focus:border-[#3cc88f] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#16241f]">
                        Your Location
                      </label>
                      <input
                        type="text"
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        placeholder="City / Suburb"
                        className="w-full rounded-xl border border-[#dce4e0] px-3.5 py-2.5 text-sm text-[#101f1a] focus:border-[#3cc88f] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#16241f]">
                      Write Your Message *
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="How can we assist you regarding senior care, visits, or donations?"
                      required
                      className="w-full rounded-xl border border-[#dce4e0] px-3.5 py-2.5 text-sm text-[#101f1a] focus:border-[#3cc88f] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3cc88f] to-[#1a7a50] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:opacity-95 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
