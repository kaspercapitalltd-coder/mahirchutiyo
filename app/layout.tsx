import type { Metadata } from 'next';
import { Syne, Inter_Tight } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
  weight: ['400', '600', '700', '800'],
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
});

import { SITE_META } from '@/lib/constants';

export const metadata: Metadata = {
  title: {
    template: '%s | The Capital Guru',
    default: "The Capital Guru — India's #1 F&O Signal Platform | NSE BSE Signals",
  },
  description:
    "Stop guessing. Start winning. Premium NSE & BSE Futures & Options signals delivered to your Telegram — every single trading day.",
  icons: {
    icon: [
      { url: 'https://i.ibb.co/n8fq16F6/favicon.jpg' },
      { url: 'https://i.ibb.co/fjr691w/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: 'https://i.ibb.co/Xx2xcX2w/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: 'https://i.ibb.co/N6g4rfhp/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: 'https://i.ibb.co/BHsbpTPC/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
    ],
    apple: [
      { url: 'https://i.ibb.co/Y47J7PFP/apple-touch-icon.png' }
    ]
  },
  openGraph: {
    images: [
      { url: SITE_META.ogImage }
    ]
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${syne.variable} ${interTight.variable} scroll-smooth`}>
      <body className="antialiased font-body bg-brand-dark text-white relative min-h-screen flex flex-col pt-20" suppressHydrationWarning>
        <div className="fixed inset-0 z-[-1] opacity-20 pointer-events-none mix-blend-overlay" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
        }}></div>
        <Toaster 
          position="top-center"
          toastOptions={{
            style: {
              background: '#111111',
              color: '#fff',
              border: '1px solid #D4AF37',
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
