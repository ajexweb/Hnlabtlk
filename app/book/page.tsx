import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Clock, Home, Phone, ShieldCheck } from 'lucide-react';
import { LAB_INFO } from '@/lib/lab-data';
import { Reveal } from '@/components/reveal';
import { BookingForm } from '@/components/booking-form';

export const metadata: Metadata = {
  title: 'Book Test | Hindustan Laboratory, Thalarka',
  description:
    'Book a diagnostic blood test or home sample collection at Hindustan Laboratory, Ward No. 8, Thalarka, Hanumangarh via WhatsApp.',
};

export default function BookPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <Reveal immediate className="max-w-2xl">
        <p className="font-mono text-xs font-medium text-[#15803D]">
          Appointment &amp; Home Collection
        </p>
        <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B0D0C]">
          Book a Diagnostic Test
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4B5550]">
          Reserve a quick walk-in slot at Ward No. 8, Thalarka or request home
          sample collection. Submit the form below to confirm on WhatsApp.
        </p>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <Reveal immediate delay={0.06} className="min-w-0 lg:col-span-8">
          <Suspense
            fallback={
              <div className="glass-surface-strong rounded-2xl p-8 text-sm text-[#4B5550]">
                Loading booking form...
              </div>
            }
          >
            <BookingForm />
          </Suspense>
        </Reveal>

        <Reveal immediate delay={0.1} className="min-w-0 space-y-5 lg:col-span-4">
          <div className="rounded-2xl bg-[#0B0D0C] p-6 text-white">
            <h2 className="font-display text-lg font-bold text-white">
              Need urgent help?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#C2CCC6]">
              Prefer to speak directly with our laboratory desk for fasting
              instructions or urgent fever testing? Call us anytime during open
              hours.
            </p>
            <a
              href={LAB_INFO.phoneHref}
              className="btn-sheen mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#DCFCE7] px-4 text-sm font-semibold text-[#0B0D0C] whitespace-nowrap hover:bg-[#86EFAC]"
            >
              <Phone className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
              <span className="font-mono tabular-nums">
                {LAB_INFO.phoneDisplay}
              </span>
            </a>
          </div>

          <div className="glass-surface-strong divide-y divide-black/8 rounded-2xl">
            <div className="flex items-start gap-3 p-5">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[#0B0D0C]">
                  Lab Timings
                </h3>
                <p className="mt-0.5 text-xs text-[#4B5550] tabular-nums">
                  {LAB_INFO.hoursDetail}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-5">
              <Home
                className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[#0B0D0C]">
                  Home Sample Collection
                </h3>
                <p className="mt-0.5 text-xs text-[#4B5550]">
                  Available across Thalarka and nearby wards for senior citizens
                  and fasting morning samples.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-5">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[#0B0D0C]">
                  Sterile &amp; Confidential
                </h3>
                <p className="mt-0.5 text-xs text-[#4B5550]">
                  Single-use disposable supplies with digital reports sent
                  privately via WhatsApp or Email.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
