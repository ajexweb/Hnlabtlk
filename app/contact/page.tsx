import type { Metadata } from 'next';
import {
  Accessibility,
  ArrowUpRight,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { LAB_INFO } from '@/lib/lab-data';
import { Reveal } from '@/components/reveal';

export const metadata: Metadata = {
  title: 'Contact & Location | Hindustan Laboratory, Thalarka',
  description:
    'Visit Hindustan Laboratory at Ward No. 8, Near Govt. Sr. Sec. School, Thalarka, Hanumangarh, Rajasthan – 335524. Call +91 77330 03846 or get directions.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <Reveal immediate className="max-w-2xl">
        <p className="font-mono text-xs font-medium text-[#15803D]">
          Visit Our Center · Thalarka, Rajasthan
        </p>
        <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B0D0C]">
          Contact &amp; Location
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4B5550]">
          Reach out directly by phone, WhatsApp, email, or Instagram — or visit
          us in Ward No. 8, Thalarka during daily operating hours.
        </p>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Contact Details & One-Tap Actions */}
        <Reveal immediate delay={0.06} className="min-w-0 lg:col-span-5">
          <div className="glass-surface-strong flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-[#DCFCE7] text-[#15803D]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-sm font-bold text-[#0B0D0C]">
                    Laboratory Address
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#3F4944]">
                    {LAB_INFO.addressLine1}
                    <br />
                    {LAB_INFO.addressLine2}
                    <br />
                    {LAB_INFO.addressLine3}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-[#DCFCE7] text-[#15803D]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-sm font-bold text-[#0B0D0C]">
                    Operating Hours
                  </h2>
                  <p className="mt-1 text-sm text-[#3F4944] tabular-nums">
                    {LAB_INFO.hoursDetail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-[#DCFCE7] text-[#15803D]">
                  <Accessibility className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-sm font-bold text-[#0B0D0C]">
                    Accessibility
                  </h2>
                  <p className="mt-1 text-sm text-[#3F4944]">
                    {LAB_INFO.accessibility} · Serving {LAB_INFO.serviceArea}.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct One-Tap Action Buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-black/10 pt-6 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={LAB_INFO.phoneHref}
                className="btn-sheen btn-sheen-mint inline-flex min-h-[48px] items-center justify-between rounded-xl bg-[#0B0D0C] px-4 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#141715]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#86EFAC]" aria-hidden="true" />
                  <span>Call Now</span>
                </span>
                <span className="font-mono text-xs text-[#C2CCC6] tabular-nums">
                  {LAB_INFO.phoneDisplay}
                </span>
              </a>

              <a
                href={LAB_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex min-h-[48px] items-center justify-between rounded-xl border border-[#4ADE80]/60 bg-[#DCFCE7]/80 px-4 py-3 text-sm font-semibold text-[#0B0D0C] whitespace-nowrap transition-colors hover:bg-[#DCFCE7]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageCircle
                    className="h-4 w-4 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Us</span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#15803D]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={LAB_INFO.emailHref}
                className="inline-flex min-h-[48px] items-center justify-between gap-2 rounded-xl border border-black/12 bg-white px-4 py-3 text-sm font-semibold text-[#0B0D0C] transition-colors hover:bg-[#F2F6F4]"
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{LAB_INFO.email}</span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#4B5550]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={LAB_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-between rounded-xl border border-black/12 bg-white px-4 py-3 text-sm font-semibold text-[#0B0D0C] whitespace-nowrap transition-colors hover:bg-[#F2F6F4]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Instagram
                    className="h-4 w-4 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <span>Instagram</span>
                </span>
                <span className="text-xs font-medium text-[#4B5550]">
                  {LAB_INFO.instagramHandle}
                </span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Embedded Map & Directions */}
        <Reveal immediate delay={0.1} className="min-w-0 lg:col-span-7">
          <div className="glass-surface-strong flex h-full flex-col overflow-hidden rounded-2xl">
            <div className="relative min-h-[340px] flex-1 bg-[#E5ECE8] sm:min-h-[440px]">
              <iframe
                title="Hindustan Laboratory location map — Thalarka, Hanumangarh, Rajasthan"
                src={LAB_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>

            <div className="flex flex-col items-start justify-between gap-4 border-t border-black/10 bg-white/90 p-5 sm:flex-row sm:items-center sm:p-6">
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-[#0B0D0C]">
                  {LAB_INFO.name}, Thalarka
                </p>
                <p className="mt-0.5 text-xs text-[#4B5550]">
                  {LAB_INFO.landmark} · PIN 335524
                </p>
              </div>
              <a
                href={LAB_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen btn-sheen-mint inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B0D0C] px-5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#141715]"
              >
                <Navigation
                  className="h-4 w-4 text-[#86EFAC]"
                  aria-hidden="true"
                />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
