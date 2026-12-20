import type { Metadata, Viewport } from 'next';
import { Manrope, Public_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { AmbientBackground } from '@/components/ambient-background';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ScrollToTop } from '@/components/scroll-to-top';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-public-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#f8faf9',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Hindustan Laboratory | Diagnostic & Pathology Center, Thalarka',
  description:
    'Trusted medical diagnostic and pathology laboratory in Ward No. 8, Thalarka, Hanumangarh, Rajasthan since 2002. DMLT/CMLT certified testing, CBC, fever profiles, LFT, KFT, urine routine, home sample collection, and outsourced specialty tests.',
  openGraph: {
    title: 'Hindustan Laboratory | Diagnostic & Pathology Center, Thalarka',
    description:
      '24+ years of accurate pathology and blood testing in Thalarka, Hanumangarh, Rajasthan. Open daily 7:00 AM – 8:00 PM.',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hindustan Laboratory | Thalarka, Hanumangarh',
    description:
      'DMLT/CMLT certified diagnostic laboratory since 2002. CBC, LFT, KFT, Fever Profiles, and Home Sample Collection.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${publicSans.variable} ${ibmPlexMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="relative min-h-[100dvh] overflow-x-clip bg-[#F8FAF9] text-[#0B0D0C] antialiased selection:bg-[#DCFCE7] selection:text-[#0B0D0C]"
      >
        <AmbientBackground />
        <ScrollToTop />
        <div className="relative z-10 flex min-h-[100dvh] flex-col overflow-x-clip">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
