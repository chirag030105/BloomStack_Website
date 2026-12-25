import type { Metadata, Viewport } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { SitePreloader } from '@/components/motion/SitePreloader';
import { SITE_CONFIG } from '@/content/site-config';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0B1F33',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.getSiteUrl()),
  title: {
    default: SITE_CONFIG.defaultSocialTitle,
    template: '%s',
  },
  description: SITE_CONFIG.defaultSocialDescription,
  applicationName: SITE_CONFIG.brandName,
  icons: {
    icon: '/branding/bloomstack-final-logo.png',
    apple: '/branding/bloomstack-final-logo.png',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-mist font-sans text-navy antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SitePreloader />
        <MotionProvider>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
