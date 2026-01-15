import type { Metadata, Viewport } from 'next'
import { Inter, Roboto } from 'next/font/google'
import './globals.css'
import AccessibilityProvider from '../components/AccessibilityProvider'
import ScrollProgress from '../components/ScrollProgress'
import RouteEffect from '../components/RouteEffect'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto',
})

export const metadata: Metadata = {
  title: 'Clouser',
  description: 'Premium industrial B2B products and expertise for construction, manufacturing, utilities, aerospace, and more. Trusted by 500+ companies worldwide.',
  keywords: ['industrial', 'B2B', 'manufacturing', 'construction', 'utilities', 'aerospace', 'MRO', 'safety', 'compliance'],
  authors: [{ name: 'ShurSales Team' }],
  creator: 'ShurSales',
  publisher: 'ShurSales',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://shursales.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'ShurSales | Industrial B2B Solutions',
    description: 'Premium industrial B2B products and expertise for construction, manufacturing, utilities, and more.',
    url: 'https://shursales.com',
    siteName: 'ShurSales',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'ShurSales - Industrial B2B Solutions',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ShurSales | Industrial B2B Solutions',
    description: 'Premium industrial B2B products and expertise for construction, manufacturing, utilities, and more.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.json',
  other: {
    'msapplication-TileColor': '#2563eb',
    'msapplication-config': '/browserconfig.xml',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${roboto.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preload" href="/fonts/inter-var.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="dns-prefetch" href="//images.unsplash.com" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        {/* Organization JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'ShurSales',
              url: 'https://shursales.com',
              logo: 'https://shursales.com/icon.svg',
              sameAs: [
                'https://www.linkedin.com/company/shursales',
                'https://twitter.com/shursales'
              ],
              contactPoint: [
                {
                  '@type': 'ContactPoint',
                  telephone: '+1-555-123-4567',
                  contactType: 'customer service',
                  areaServed: 'US',
                  availableLanguage: ['English']
                }
              ]
            })
          }}
        />

        {/* PWA Icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* Critical CSS will be inlined here by build process */}
        <style dangerouslySetInnerHTML={{
          __html: `
            /* Critical above-the-fold styles */
            body { font-family: ${inter.style.fontFamily}, system-ui, sans-serif; }
            .hero-section { min-height: 100vh; }
            
            /* Reduced motion support */
            @media (prefers-reduced-motion: reduce) {
              *, *::before, *::after {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
                scroll-behavior: auto !important;
              }
            }
            
            /* High contrast support */
            @media (prefers-contrast: high) {
              .bg-slate-50 { background-color: #ffffff !important; }
              .text-slate-600 { color: #000000 !important; }
              .border-slate-200 { border-color: #000000 !important; }
            }
            
            /* Focus indicators */
            .focus-visible:focus {
              outline: 2px solid #2563eb;
              outline-offset: 2px;
              border-radius: 4px;
            }
            
            @media (prefers-contrast: high) {
              .focus-visible:focus {
                outline: 3px solid #000000;
              }
            }
          `
        }} />
      </head>
      <body className={`${inter.className} antialiased`}>
        {/* Skip to content link */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-white focus:text-ink focus:shadow-depth-2 focus:outline-none"
        >
          Skip to content
        </a>
        {/* Global background layers */}
        <div aria-hidden className="fixed inset-0 -z-10">
          {/* Subtle radial glow blobs */}
          <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-ink-300/25 blur-3xl mix-blend-multiply dark:bg-ink-700/20" />
          <div className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-ink-400/20 blur-3xl mix-blend-multiply dark:bg-ink-600/15" />
          {/* Soft grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03]"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, #0f172a 1px, transparent 0)'
              , backgroundSize: '28px 28px'
            }}
          />
        </div>

        {/* Scroll progress indicator */}
        {/* <ScrollProgress /> */}
        <RouteEffect>
          <AccessibilityProvider>
            {children}
          </AccessibilityProvider>
        </RouteEffect>
        {/* Service Worker Registration */}
        <script dangerouslySetInnerHTML={{
          __html: `
            if ('serviceWorker' in navigator) {
              window.addEventListener('load', function() {
                navigator.serviceWorker.register('/sw.js')
                  .then(function(registration) {
                    console.log('SW registered: ', registration);
                  })
                  .catch(function(registrationError) {
                    console.log('SW registration failed: ', registrationError);
                  });
              });
            }
          `
        }} />
      </body>
    </html>
  )
}
