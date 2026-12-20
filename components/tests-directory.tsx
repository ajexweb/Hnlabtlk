'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Search, X, ArrowRight, RotateCcw } from 'lucide-react';
import {
  DIAGNOSTIC_TESTS,
  TEST_CATEGORIES,
  type TestCategory,
} from '@/lib/lab-data';

type FilterOption = 'All' | TestCategory;

export function TestsDirectory() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');
  const [query, setQuery] = useState('');

  const filteredTests = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return DIAGNOSTIC_TESTS.filter((test) => {
      const matchesCategory =
        selectedCategory === 'All' || test.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        test.name.toLowerCase().includes(normalized) ||
        test.summary.toLowerCase().includes(normalized) ||
        test.sampleType.toLowerCase().includes(normalized) ||
        test.category.toLowerCase().includes(normalized) ||
        test.code.toLowerCase().includes(normalized)
      );
    });
  }, [selectedCategory, query]);

  const handleReset = () => {
    setSelectedCategory('All');
    setQuery('');
  };

  return (
    <div>
      {/* Search & Category Filter Controls */}
      <div className="glass-surface-strong rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5550]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search CBC, dengue, LFT, thyroid, urine..."
              aria-label="Search diagnostic tests"
              className="min-h-[46px] w-full rounded-xl border border-black/12 bg-white pl-10 pr-10 text-sm text-[#0B0D0C] placeholder:text-[#6B7670] transition-colors focus:border-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#86EFAC]/50"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#4B5550] hover:bg-black/5 hover:text-[#0B0D0C]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="text-xs font-medium text-[#4B5550] tabular-nums whitespace-nowrap">
            Showing {filteredTests.length} of {DIAGNOSTIC_TESTS.length} tests
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filter tests by category"
          className="mt-4 flex flex-wrap items-center gap-2 border-t border-black/8 pt-4"
        >
          {(['All', ...TEST_CATEGORIES] as FilterOption[]).map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 sm:text-sm ${
                  isActive
                    ? 'bg-[#0B0D0C] text-white'
                    : 'border border-black/10 bg-white/80 text-[#3F4944] hover:border-[#4ADE80]/60 hover:bg-[#DCFCE7]/55 hover:text-[#0B0D0C]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filteredTests.length === 0 ? (
        <div className="glass-surface-strong mt-8 rounded-2xl p-10 text-center">
          <p className="font-display text-lg font-bold text-[#0B0D0C]">
            No matching tests found
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#4B5550]">
            Try searching with a different keyword or reset the category filter.
            If a prescribed test is not listed, you can still book it directly
            via WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-black/12 bg-white px-4 text-sm font-semibold text-[#0B0D0C] whitespace-nowrap hover:bg-[#DCFCE7]/40"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
            <Link
              href="/book"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B0D0C] px-5 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#141715]"
            >
              <span>Request Custom Test</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredTests.map((test) => (
            <article
              key={test.id}
              className="glass-surface-strong flex min-w-0 flex-col justify-between rounded-2xl p-5 transition-transform duration-150 hover:-translate-y-0.5 sm:p-6"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4B5550]">
                  <span className="font-mono font-medium text-[#15803D] tabular-nums">
                    {test.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{test.category}</span>
                  {test.isOutsourced && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#0B0D0C]">
                        Partner Reference Lab
                      </span>
                    </>
                  )}
                </div>

                <h2 className="mt-2 font-display text-lg font-bold leading-snug text-[#0B0D0C]">
                  {test.name}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5550]">
                  {test.summary}
                </p>
              </div>

              <div className="mt-5">
                <dl className="grid grid-cols-1 gap-3 border-t border-black/8 pt-4 text-xs sm:grid-cols-3">
                  <div className="min-w-0">
                    <dt className="font-medium text-[#6B7670]">Sample</dt>
                    <dd className="mt-0.5 font-medium text-[#0B0D0C]">
                      {test.sampleType}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="font-medium text-[#6B7670]">Preparation</dt>
                    <dd className="mt-0.5 font-medium text-[#0B0D0C]">
                      {test.preparation}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="font-medium text-[#6B7670]">Report Time</dt>
                    <dd className="mt-0.5 font-medium text-[#0B0D0C] tabular-nums">
                      {test.reportTime}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-black/8 pt-4">
                  <Link
                    href={`/book?test=${encodeURIComponent(test.name)}`}
                    className="btn-sheen btn-sheen-mint inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#0B0D0C] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#141715] sm:text-sm"
                  >
                    <span>Book This Test</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
