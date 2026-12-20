import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Accessibility,
  ArrowRight,
  Award,
  Building2,
  MapPin,
} from 'lucide-react';
import { LAB_INFO, QUALITY_PILLARS } from '@/lib/lab-data';
import { Reveal } from '@/components/reveal';
import { SafeImage } from '@/components/safe-image';

export const metadata: Metadata = {
  title: 'About & Legacy | Hindustan Laboratory, Thalarka',
  description:
    'Serving Thalarka, Hanumangarh since 2002 with DMLT/CMLT certified pathology testing, wheelchair-accessible facilities, and reference lab partnerships in Delhi, Jaipur, and Hanumangarh.',
};

const MILESTONES = [
  { value: String(LAB_INFO.established), label: 'Year Established' },
  { value: `${LAB_INFO.yearsExperience} Years`, label: 'Local Diagnostic Service' },
  { value: LAB_INFO.ratingLabel, label: LAB_INFO.ratingSource },
  { value: '3 Cities', label: 'Reference Lab Network' },
] as const;

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      {/* Header */}
      <Reveal immediate className="max-w-3xl">
        <p className="font-mono text-xs font-medium text-[#15803D] tabular-nums">
          Since {LAB_INFO.established} · Ward No. 8, Thalarka
        </p>
        <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3.15rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B0D0C]">
          Over two decades of dependable diagnostics in Hanumangarh.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5550]">
          Founded in {LAB_INFO.established}, {LAB_INFO.name} serves families,
          seniors, and clinicians across {LAB_INFO.serviceArea} with honest
          testing, clean procedures, and timely reporting.
        </p>
      </Reveal>

      {/* Editorial 16:9 Lab Visual */}
      <Reveal immediate delay={0.08} className="mt-8">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-black/10 bg-[#0B0D0C]">
          <SafeImage
            src="/images/about-microscopy.jpg"
            alt="Optical pathology microscope and glass specimen slides on a clean white laboratory bench"
            priority
            sizes="(max-width: 1200px) 100vw, 1152px"
            aspectLabel="Pathology & Microscopy"
            className="object-cover"
          />
        </div>
      </Reveal>

      {/* Matte-Black Key Metrics Strip */}
      <Reveal className="mt-8">
        <section
          aria-label="Laboratory milestones"
          className="overflow-hidden rounded-2xl border border-black/15 bg-[#0B0D0C] text-white"
        >
          <div className="grid grid-cols-2 divide-y divide-white/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {MILESTONES.map((item, idx) => (
              <div
                key={item.label}
                className={`min-w-0 p-5 sm:p-7 ${
                  idx % 2 === 0 ? 'border-r border-white/10 sm:border-r-0' : ''
                }`}
              >
                <p className="font-display text-2xl font-extrabold text-[#86EFAC] tabular-nums sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1.5 text-xs text-[#C2CCC6] sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Credentials & Accessibility */}
      <section className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Reveal className="glass-surface-strong min-w-0 rounded-2xl p-6 sm:p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-[#DCFCE7] text-[#15803D]">
            <Award className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-display text-xl font-bold text-[#0B0D0C]">
            Verified Qualifications
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4B5550]">
            Testing and laboratory operations are backed by{' '}
            <strong className="font-semibold text-[#0B0D0C]">
              {LAB_INFO.qualifications}
            </strong>{' '}
            from{' '}
            <strong className="font-semibold text-[#0B0D0C]">
              {LAB_INFO.university}
            </strong>
            . Our approach prioritizes clear communication, careful specimen
            labeling, and reliable repeat consistency.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="glass-surface-strong min-w-0 rounded-2xl p-6 sm:p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-[#DCFCE7] text-[#15803D]">
            <Accessibility className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-display text-xl font-bold text-[#0B0D0C]">
            Wheelchair-Accessible Facility
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4B5550]">
            Conveniently located {LAB_INFO.landmark} in Ward No. 8, Thalarka,
            our ground-level center offers smooth wheelchair access for elderly
            and mobility-assisted patients. Home sample collection is also
            available on request.
          </p>
        </Reveal>
      </section>

      {/* Quality & Hygiene Standards (Clean Hairline Editorial List) */}
      <section aria-labelledby="quality-heading" className="mt-16">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#15803D]">
            Clinical Standards
          </p>
          <h2
            id="quality-heading"
            className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B0D0C] sm:text-3xl"
          >
            Quality &amp; hygiene at every step
          </h2>
        </Reveal>

        <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
          {QUALITY_PILLARS.map((pillar) => (
            <Reveal
              key={pillar.index}
              className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <span className="font-mono text-sm font-medium text-[#15803D] tabular-nums sm:col-span-1">
                {pillar.index}.
              </span>
              <h3 className="font-display text-lg font-bold text-[#0B0D0C] sm:col-span-4">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#4B5550] sm:col-span-7">
                {pillar.description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Outsourced Reference Lab Network */}
      <section aria-labelledby="network-heading" className="mt-16">
        <Reveal className="glass-surface-strong rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-medium text-[#15803D]">
                <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Outsourced Specialty Diagnostics</span>
              </div>
              <h2
                id="network-heading"
                className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B0D0C] sm:text-3xl"
              >
                Connected with leading reference labs without leaving Thalarka.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5550] sm:text-base">
                For specialized tests such as thyroid panels, HbA1c, Vitamin D &amp;
                B12, urine cultures, and advanced markers, samples are collected
                hygienically at our Thalarka center and dispatched via proper
                cold-chain handling to top partner laboratories.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/tests"
                  className="btn-sheen btn-sheen-mint inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B0D0C] px-5 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#141715]"
                >
                  <span>View Specialized Tests</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/book"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-black/12 bg-white px-5 text-sm font-semibold text-[#0B0D0C] whitespace-nowrap hover:bg-[#DCFCE7]/50"
                >
                  <span>Book Collection</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              {[
                {
                  city: 'Delhi',
                  detail: 'Specialized hormones, vitamin panels & advanced pathology',
                },
                {
                  city: 'Jaipur',
                  detail: 'Culture & sensitivity, HbA1c, and molecular diagnostics',
                },
                {
                  city: 'Hanumangarh',
                  detail: 'Same-cycle regional biochemistry & urgent confirmation',
                },
              ].map((hub) => (
                <div
                  key={hub.city}
                  className="rounded-xl border border-black/10 bg-white/85 p-4"
                >
                  <div className="flex items-center gap-2 font-display text-base font-bold text-[#0B0D0C]">
                    <MapPin className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                    <span>{hub.city}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5550]">
                    {hub.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
