import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { LAB_INFO } from '@/lib/lab-data';
import { Reveal } from '@/components/reveal';
import { TestsDirectory } from '@/components/tests-directory';

export const metadata: Metadata = {
  title: 'Diagnostic Tests | Hindustan Laboratory, Thalarka',
  description:
    'Browse blood tests, CBC, fever profiles, LFT, KFT, urine routine, and specialized outsourced tests at Hindustan Laboratory in Thalarka, Hanumangarh.',
};

export default function TestsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <Reveal immediate className="max-w-2xl">
        <p className="font-mono text-xs font-medium text-[#15803D]">
          Diagnostic Directory · In-House &amp; Partner Reference Labs
        </p>
        <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B0D0C]">
          Diagnostic Tests
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4B5550]">
          Clear sample requirements, fasting guidance, and expected report
          timing. Specialized outsourced tests are processed through trusted
          reference labs in {LAB_INFO.partnerCities.join(', ')}.
        </p>
      </Reveal>

      <div className="mt-8">
        <TestsDirectory />
      </div>

      {/* Bottom reassurance strip for unlisted prescription tests */}
      <Reveal className="mt-12">
        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#0B0D0C] p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div className="min-w-0 max-w-xl">
            <h2 className="font-display text-xl font-bold text-white">
              Need a test not listed above?
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#C2CCC6]">
              Send your prescription photo on WhatsApp or call us directly. We
              arrange safe sample dispatch for specialized panels via Delhi,
              Jaipur, and Hanumangarh laboratories.
            </p>
          </div>
          <Link
            href="/book"
            className="btn-sheen inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#DCFCE7] px-5 py-2.5 text-sm font-semibold text-[#0B0D0C] whitespace-nowrap shrink-0 transition-colors hover:bg-[#86EFAC]"
          >
            <span>Book or Ask on WhatsApp</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
