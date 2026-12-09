import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from '@/components/Providers';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ServiceWorkerRegister } from '@/components/ServiceWorkerRegister';

export const metadata: Metadata = {
  metadataBase: new URL('https://ramsay-hunt-hub.vercel.app'),
  title: {
    default: 'Ramsay Hunt – The Understanding Hub',
    template: '%s | Ramsay Hunt Understanding Hub',
  },
  description:
    'An accessible, evidence-based information and support hub for people affected by Ramsay Hunt syndrome, their families and carers: symptoms, treatments, practical tools and UK benefits guidance.',
  keywords: [
    'Ramsay Hunt syndrome',
    'Ramsay Hunt',
    'herpes zoster oticus',
    'facial palsy',
    'facial paralysis',
    'tinnitus',
    'hearing loss',
    'patient information',
    'UK benefits PIP',
  ],
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: 'Ramsay Hunt – The Understanding Hub',
    title: 'Ramsay Hunt – The Understanding Hub',
    description:
      'Understand Ramsay Hunt syndrome, manage everyday difficulties, prepare for appointments and find support.',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f8f9' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1519' },
  ],
  width: 'device-width',
  initialScale: 1,
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Ramsay Hunt – The Understanding Hub',
  description:
    'Evidence-based patient information and practical tools for people affected by Ramsay Hunt syndrome.',
  inLanguage: 'en-GB',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          // Safe static JSON-LD; no user data involved.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <Providers>
          <a className="skip-link" href="#main">
            Skip to main content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <ServiceWorkerRegister />
        </Providers>
      </body>
    </html>
  );
}
