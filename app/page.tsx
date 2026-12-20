import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  FileCheck2,
  CalendarCheck,
  FlaskConical,
  Building2,
  Navigation,
} from 'lucide-react';
import { DIAGNOSTIC_TESTS, LAB_INFO } from '@/lib/lab-data';
import { Reveal } from '@/components/reveal';
import { SafeImage } from '@/components/safe-image';

const HIGHLIGHTS = [
  {
    icon: Clock,
    label: 'Operating Timings',
    value: LAB_INFO.hoursShort,
    meta: 'Open Daily · All Week',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Ward No. 8, Thalarka',
    meta: 'Tehsil Rawatsar, Hanumangarh',
  },
  {
    icon: ShieldCheck,
    label: 'Certified Accuracy',
    value: LAB_INFO.qualifications,
    meta: `Trusted Since ${LAB_INFO.established}`,
  },
  {
    icon: FileCheck2,
    label: 'Fast Reports',
    value: 'Same-Day Digital',
    meta: 'WhatsApp, Email & Print',
  },
] as const;

export default function HomePage() {
  const outsourcedCount = DIAGNOSTIC_TESTS.filter((t) => t.isOutsourced).length;
  const totalTests = DIAGNOSTIC_TESTS.length;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-6 pt-8 sm:px-6 sm:pt-12 lg:px-8 lg:pt-14">
      {/* HERO SECTION: Clean 2-column balanced split */}
      <section
        aria-label="Hindustan Laboratory overview"
        className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10"
      >
        <Reveal
          immediate
          className="flex min-w-0 flex-col justify-center lg:col-span-7"
        >
          <p className="font-mono text-xs font-medium tracking-wide text-[#15803D] tabular-nums">
            Established {LAB_INFO.established} · {LAB_INFO.yearsExperience} Years of Care · Thalarka, Hanumangarh
          </p>

          <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.25rem,4.5vw,3.65rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0B0D0C]">
            Precision pathology and blood diagnostics you can trust.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3F4944] sm:text-[17px]">
            {LAB_INFO.name} provides certified routine blood tests, fever
            profiles, LFT, KFT, urine pathology, and home sample collection in
            Ward No. 8, Thalarka — backed by partner reference labs in Delhi,
            Jaipur, and Hanumangarh.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/tests"
              className="btn-sheen btn-sheen-mint inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0B0D0C] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_8px_24px_-12px_rgba(11,13,12,0.5)] transition-transform duration-150 hover:bg-[#141715] active:scale-[0.98]"
            >
              <span>Explore Tests</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/book"
              className="btn-sheen inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#4ADE80]/60 bg-[#DCFCE7]/80 px-6 py-3 text-sm font-semibold text-[#0B0D0C] backdrop-blur-[16px] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DCFCE7] active:scale-[0.98]"
            >
              <CalendarCheck className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
              <span>Book Test</span>
            </Link>

            <a
              href={LAB_INFO.phoneHref}
              className="btn-sheen inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-black/10 bg-white/80 px-5 py-3 text-sm font-semibold text-[#0B0D0C] backdrop-blur-[16px] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white active:scale-[0.98]"
            >
              <Phone className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
              <span className="tabular-nums">Call Now</span>
            </a>
          </div>

          <p className="mt-6 text-xs text-[#4B5550] tabular-nums">
            {LAB_INFO.landmark} · {LAB_INFO.accessibility} · Rated {LAB_INFO.ratingLabel} ({LAB_INFO.ratingSource})
          </p>
        </Reveal>

        <Reveal immediate delay={0.08} className="min-w-0 lg:col-span-5">
          <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-black/10 bg-[#0B0D0C] shadow-[0_24px_60px_-32px_rgba(11,13,12,0.35)] sm:min-h-[360px] lg:min-h-[430px]">
            <SafeImage
              src="/images/hero-diagnostic-lab.jpg"
              alt="Automated hematology analyzer inside a clean white and matte-black diagnostic laboratory"
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              aspectLabel="Hindustan Laboratory"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0D0C]/85 via-[#0B0D0C]/40 to-transparent p-5 pt-14">
              <p className="font-mono text-xs text-[#86EFAC] tabular-nums">
                Est. {LAB_INFO.established} · Automated Hematology
              </p>
              <p className="mt-1 font-display text-base font-bold text-white">
                Clean sample handling &amp; accurate reporting
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* QUICK-ACCESS HIGHLIGHTS BAR (Full-width single glass strip, zero nested box clutter) */}
      <Reveal delay={0.12} className="mt-10 sm:mt-12">
        <section
          aria-label="Key laboratory highlights"
          className="glass-surface-strong overflow-hidden rounded-2xl"
        >
          <div className="grid grid-cols-1 divide-y divide-black/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`min-w-0 p-5 sm:p-6 ${
                    idx < 2 ? 'sm:border-b sm:border-black/10 lg:border-b-0' : ''
                  } ${idx % 2 === 0 ? 'sm:border-r sm:border-black/10 lg:border-r-0' : ''}`}
                >
                  <div className="flex items-center gap-2 text-xs font-medium text-[#4B5550]">
                    <Icon className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                    <span className="min-w-0">{item.label}</span>
                  </div>
                  <p className="mt-2 font-display text-[17px] font-bold text-[#0B0D0C] tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs text-[#4B5550]">{item.meta}</p>
                </div>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* DEDICATED SUB-PAGE NAVIGATION CARDS */}
      <section aria-labelledby="explore-heading" className="mt-16 sm:mt-20">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#15803D]">
            Patient Services
          </p>
          <h2
            id="explore-heading"
            className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B0D0C] sm:text-3xl"
          >
            Everything you need, clearly organized.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4B5550] sm:text-base">
            Jump directly to our searchable test directory, book a lab visit or
            home collection, review our credentials, or get directions.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Primary Matte-Black Card: Diagnostic Tests */}
          <Reveal className="min-w-0 lg:col-span-7">
            <Link
              href="/tests"
              className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-black/15 bg-[#0B0D0C] text-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="grid h-full grid-cols-1 sm:grid-cols-12">
                <div className="flex min-w-0 flex-col justify-between p-6 sm:col-span-7 sm:p-8">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#86EFAC] tabular-nums">
                      <FlaskConical className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{totalTests} Listed Tests · 5 Categories</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-bold text-white">
                      Diagnostic Tests Directory
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#C2CCC6]">
                      Search CBC, fever profiles, LFT, KFT, urine routine, and{' '}
                      {outsourcedCount} specialized outsourced tests with sample
                      type and fasting preparation details.
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#86EFAC] whitespace-nowrap">
                    <span>Browse all tests</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <div className="relative min-h-[200px] sm:col-span-5 sm:min-h-full">
                  <SafeImage
                    src="/images/blood-collection.jpg"
                    alt="Sterile sealed blood collection tubes in a matte-black rack"
                    sizes="(max-width: 640px) 100vw, 25vw"
                    aspectLabel="Blood Testing"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </Link>
          </Reveal>

          {/* Mint Frosted Card: Book Test */}
          <Reveal delay={0.06} className="min-w-0 lg:col-span-5">
            <Link
              href="/book"
              className="group glass-surface flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#4ADE80]/40 bg-gradient-to-br from-white/90 via-[#DCFCE7]/50 to-white/85 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-medium text-[#15803D]">
                  <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Lab Visit or Home Collection</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#0B0D0C]">
                  Book an Appointment
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3F4944]">
                  Choose your test, preferred date and time slot, and send your
                  booking directly to our laboratory WhatsApp in one tap.
                </p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0B0D0C] whitespace-nowrap">
                  <span>Book via WhatsApp</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <div className="relative h-40 w-full border-t border-black/5">
                <SafeImage
                  src="/images/home-collection.jpg"
                  alt="Matte-black insulated diagnostic home sample collection kit"
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  aspectLabel="Home Collection"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            </Link>
          </Reveal>

          {/* Clean Glass Card: About & Legacy */}
          <Reveal delay={0.1} className="min-w-0 lg:col-span-6">
            <Link
              href="/about"
              className="group glass-surface-strong flex h-full flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-8"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#15803D] tabular-nums">
                  <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Since {LAB_INFO.established} · {LAB_INFO.qualifications}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0B0D0C] sm:text-2xl">
                  About &amp; Legacy
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5550]">
                  Learn about our 24+ year journey in Thalarka, hygiene
                  standards, wheelchair-accessible design, and partner reference
                  labs across Delhi, Jaipur, and Hanumangarh.
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0B0D0C] whitespace-nowrap">
                <span>Read our story</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          </Reveal>

          {/* Clean Glass Card: Contact & Location */}
          <Reveal delay={0.14} className="min-w-0 lg:col-span-6">
            <Link
              href="/contact"
              className="group glass-surface-strong flex h-full flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-8"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#15803D]">
                  <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ward No. 8 · Open Daily 7:00 AM – 8:00 PM</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0B0D0C] sm:text-2xl">
                  Contact &amp; Location
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5550]">
                  Find our complete Thalarka address, embedded map, direct call
                  and email links, and official Instagram ({LAB_INFO.instagramHandle}).
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0B0D0C] whitespace-nowrap">
                <span>View map &amp; contact</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
