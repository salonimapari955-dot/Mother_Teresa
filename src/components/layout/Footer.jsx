import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Heart, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { NAV_LINKS, NGO_PROGRAMS, SITE_CONTACT, SITE_NAME } from '../../constants/site'
import { submitNewsletterSubscription } from '../../services/donationService'

function Footer() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    submitNewsletterSubscription({ name: name.trim(), email: email.trim() })
    setSubscribed(true)
    setName('')
    setEmail('')
  }

  return (
    <footer className="bg-[#0b3326] text-emerald-50">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2.5 text-lg font-extrabold text-white">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#3cc88f] text-[#0b3326]">
                <Heart className="h-5 w-5 fill-current" />
              </span>
              <span>{SITE_NAME}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-emerald-100/80">
              Creating equal opportunities for children, elderly citizens, and underserved families
              through education, food drives, healthcare, and community support.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-900/50 px-3 py-1 text-xs font-semibold text-[#3cc88f]">
              <ShieldCheck className="h-4 w-4" />
              12A &amp; 80G Certified
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#3cc88f]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-emerald-100/85 transition hover:text-[#3cc88f]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/donate"
                  className="font-semibold text-[#3cc88f] transition hover:underline"
                >
                  Make a Donation
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#3cc88f]">
              Our Programs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NGO_PROGRAMS.map((program) => (
                <li key={program.id}>
                  <Link
                    to={`/donate?cause=${encodeURIComponent(program.category)}`}
                    className="text-emerald-100/85 transition hover:text-[#3cc88f]"
                  >
                    {program.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#3cc88f]">
              Newsletter
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-emerald-100/80">
              Stay updated with our impact stories, food drives, and upcoming community events.
            </p>
            {subscribed ? (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-400/30 bg-emerald-900/60 p-3 text-xs text-emerald-100">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3cc88f]" />
                <span>Thank you for subscribing to our updates!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 space-y-2.5">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  required
                  className="w-full rounded-lg border border-emerald-700 bg-emerald-950/60 px-3 py-2 text-sm text-white placeholder-emerald-200/50 focus:border-[#3cc88f] focus:outline-none"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  required
                  className="w-full rounded-lg border border-emerald-700 bg-emerald-950/60 px-3 py-2 text-sm text-white placeholder-emerald-200/50 focus:border-[#3cc88f] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#3cc88f] px-4 py-2 text-sm font-bold text-[#0b3326] transition hover:bg-[#32b57f]"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-emerald-800/80 pt-6 text-xs text-emerald-100/75 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-[#3cc88f]" />
              {SITE_CONTACT.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-[#3cc88f]" />
              {SITE_CONTACT.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#3cc88f]" />
              Mumbai, India
            </span>
          </div>
          <p>
            &copy; {new Date().getFullYear()} {SITE_NAME}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
