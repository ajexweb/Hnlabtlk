'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Phone, X, ArrowUpRight } from 'lucide-react';
import { LAB_INFO } from '@/lib/lab-data';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/tests', label: 'Tests' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const menuOpen = menuOpenPath === pathname;

  const setMenuOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setMenuOpenPath((current) => {
      const isOpen = current === pathname;
      const next = typeof open === 'function' ? open(isOpen) : open;
      return next ? pathname : null;
    });
  };

  // Close mobile drawer on Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpenPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/10 bg-white/75 backdrop-blur-[16px]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          href="/"
          className="font-display text-lg font-extrabold tracking-tight text-[#0B0D0C] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-80"
        >
          {LAB_INFO.name}
        </Link>

        {/* Zone 2: Desktop single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#0B0D0C]'
                    : 'text-[#4B5550] hover:text-[#0B0D0C]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#16A34A]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (desktop) + menu toggle (mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/book"
            className="btn-sheen btn-sheen-mint hidden md:inline-flex items-center justify-center rounded-lg bg-[#0B0D0C] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-[#141715] active:scale-[0.98]"
          >
            Book Test
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-black/10 bg-white/80 text-[#0B0D0C] backdrop-blur-[16px] transition-colors duration-150 hover:bg-[#DCFCE7]/60 md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Frosted Glass Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-black/10 bg-white/92 backdrop-blur-[20px] md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-6xl flex-col px-4 py-4 sm:px-6"
            >
              {[
                ...NAV_LINKS,
                { href: '/book', label: 'Book Test' },
              ].map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[48px] items-center justify-between border-b border-black/5 px-2 text-base font-medium transition-colors ${
                      isActive
                        ? 'text-[#15803D]'
                        : 'text-[#0B0D0C] hover:text-[#15803D]'
                    }`}
                  >
                    <span className="whitespace-nowrap">{link.label}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#4B5550]"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}

              <div className="mt-4 grid grid-cols-2 gap-3">
                <a
                  href={LAB_INFO.phoneHref}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-[#0B0D0C] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <Link
                  href="/book"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#0B0D0C] px-3 text-sm font-semibold text-white whitespace-nowrap"
                >
                  Book Test
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
