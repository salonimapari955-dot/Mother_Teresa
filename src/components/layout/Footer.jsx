import { Link } from 'react-router-dom'
import { Clock, Heart, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { NAV_LINKS, NGO_PROGRAMS, SITE_CONTACT, SITE_NAME } from '../../constants/site'

function Footer() {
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
                  to="/donate#scan-to-donate"
                  className="font-semibold text-[#3cc88f] transition hover:underline"
                >
                  Scan to Donate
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
                    to={`/donate?cause=${encodeURIComponent(program.category)}#scan-to-donate`}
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
              Get In Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-emerald-100/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3cc88f]" />
                <span className="leading-snug">{SITE_CONTACT.addressPrimary}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#3cc88f]" />
                <span>{SITE_CONTACT.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#3cc88f]" />
                <span className="break-all">{SITE_CONTACT.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#3cc88f]" />
                <span>{SITE_CONTACT.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-emerald-800/80 pt-6 text-xs text-emerald-100/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE_NAME}. All Rights Reserved.
          </p>
          <p>12A &amp; 80G Tax Exempt Non-Profit Trust</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
