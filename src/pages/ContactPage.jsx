import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import { SITE_CONTACT } from '../constants/site'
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
      <section className="border-b border-[#eef3f0] bg-gradient-to-b from-white to-[#f8faf9] py-14 sm:py-18">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <SectionHeading
            tag="Contact Us"
            title="Get In"
            accent="Touch"
            subtitle="Have questions about donating, volunteering, or CSR partnerships? Reach out to our team anytime."
          />
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[#e2e8e5] bg-white p-6 shadow-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e9f8f1] text-[#1a7a50]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#101f1a]">Location 1 (Head Centre)</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4d5c56]">
                    {SITE_CONTACT.addressPrimary}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e2e8e5] bg-white p-6 shadow-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e9f8f1] text-[#1a7a50]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#101f1a]">
                    Location 2 (Old Age Care Home)
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4d5c56]">
                    {SITE_CONTACT.addressSecondary}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-2xl border border-[#e2e8e5] bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-[#1a9c68]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6b7c75]">
                      Phone Number
                    </p>
                    <p className="text-sm font-bold text-[#101f1a]">{SITE_CONTACT.phone}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#e2e8e5] bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-[#1a9c68]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6b7c75]">
                      Email Address
                    </p>
                    <p className="text-sm font-bold text-[#101f1a]">{SITE_CONTACT.email}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#e2e8e5] bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-[#1a9c68]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6b7c75]">
                      Office Hours
                    </p>
                    <p className="text-sm font-bold text-[#101f1a]">{SITE_CONTACT.hours}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Leave a Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#e2e8e5] border-t-4 border-t-[#3cc88f] bg-white p-7 shadow-md sm:p-9">
              <h2 className="text-2xl font-extrabold text-[#101f1a]">Leave a Message</h2>
              <p className="mt-1 text-sm text-[#6b7c75]">
                Write to us for volunteering, 80G receipt queries, or general support.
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
                        Your message has been received (Reference:{' '}
                        <strong className="text-[#101f1a]">{submittedTicket.ticketId}</strong>).
                        Our team will get back to you shortly.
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
                          to="/donate"
                          className="rounded-lg border border-[#b8e8d0] bg-white px-4 py-2 text-xs font-bold text-[#155738] hover:bg-[#e9f8f1]"
                        >
                          Go to Donate Page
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
                        placeholder="City / State"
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
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="How can we help you or collaborate together?"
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
