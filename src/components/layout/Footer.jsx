import { Link } from 'react-router-dom'
import { Clock, ExternalLink, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import {
  GMB_MAPS_URL,
  NAV_LINKS,
  NGO_PROGRAMS,
  SITE_CONTACT,
  SITE_IMAGES,
  SITE_NAME,
  TRUST_NAME,
} from '../../constants/site'

function Footer() {
  return (
    <footer className="bg-[#0b3326] text-emerald-50">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <img
                src={SITE_IMAGES.footerLogo}
                alt={SITE_NAME}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-emerald-100/80">
              An initiative of {TRUST_NAME} (Est. 1996) in Virar, near Mumbai—providing dignified
              shelter, 24/7 nursing, palliative, and psychiatric care for senior citizens.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-900/50 px-3 py-1 text-xs font-semibold text-[#3cc88f]">
              <ShieldCheck className="h-4 w-4" />
              Part of Tata CSR Hub (TISS)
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
              Care Verticals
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
              Virar Campus &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-emerald-100/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3cc88f]" />
                <span className="leading-snug">{SITE_CONTACT.addressPrimary}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#3cc88f]" />
                <span>{SITE_CONTACT.phoneLines}</span>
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
            <a
              href={GMB_MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#3cc88f] hover:underline"
            >
              View Virar Campus on Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-emerald-800/80 pt-6 text-xs text-emerald-100/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE_NAME} &bull; {TRUST_NAME}. All Rights Reserved.
          </p>
          <p>Virar West, Palghar &bull; Borivali West, Mumbai</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
