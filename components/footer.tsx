import Link from 'next/link';
import { ArrowUpRight, Instagram, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { LAB_INFO } from '@/lib/lab-data';

const QUICK_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/tests', label: 'Diagnostic Tests' },
  { href: '/about', label: 'About & Legacy' },
  { href: '/book', label: 'Book Appointment' },
  { href: '/contact', label: 'Contact & Location' },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 border-t border-white/10 bg-[#0B0D0C] text-[#F8FAF9]">
      {/* Subtle soft mint top hairline glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-[#86EFAC]/60 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="min-w-0 md:col-span-5">
            <Link
              href="/"
              className="font-display text-xl font-extrabold tracking-tight text-white whitespace-nowrap"
            >
              {LAB_INFO.name}
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C2CCC6]">
              Serving Thalarka, Rawatsar, and surrounding villages in Hanumangarh
              since {LAB_INFO.established}. {LAB_INFO.qualifications} (
              {LAB_INFO.university}). {LAB_INFO.accessibility}.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={LAB_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen btn-sheen-mint inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-medium text-white backdrop-blur-[16px] whitespace-nowrap transition-colors duration-150 hover:border-[#86EFAC]/60 hover:bg-white/10"
              >
                <Instagram className="h-4 w-4 text-[#86EFAC]" aria-hidden="true" />
                <span>{LAB_INFO.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C2CCC6]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="min-w-0 md:col-span-3">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex text-sm text-[#C2CCC6] transition-colors duration-150 hover:text-[#86EFAC] whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="min-w-0 md:col-span-4">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Visit &amp; Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#C2CCC6]">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#86EFAC]"
                  aria-hidden="true"
                />
                <span className="min-w-0 leading-relaxed">
                  {LAB_INFO.addressLine1}, {LAB_INFO.addressLine2},{' '}
                  {LAB_INFO.addressLine3}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#86EFAC]"
                  aria-hidden="true"
                />
                <a
                  href={LAB_INFO.phoneHref}
                  className="font-mono tabular-nums text-white transition-colors hover:text-[#86EFAC] whitespace-nowrap"
                >
                  {LAB_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#86EFAC]"
                  aria-hidden="true"
                />
                <a
                  href={LAB_INFO.emailHref}
                  className="break-all transition-colors hover:text-[#86EFAC]"
                >
                  {LAB_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock
                  className="h-4 w-4 shrink-0 text-[#86EFAC]"
                  aria-hidden="true"
                />
                <span className="tabular-nums">{LAB_INFO.hoursDetail}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Attribution Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A3B1A8] sm:flex-row sm:items-center">
          <p className="tabular-nums">
            © {currentYear} {LAB_INFO.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>Developed by {LAB_INFO.developerName}</span>
            <span aria-hidden="true">·</span>
            <a
              href={LAB_INFO.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#86EFAC] transition-colors hover:text-[#DCFCE7] whitespace-nowrap"
            >
              <span>Instagram: {LAB_INFO.developerHandle}</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
