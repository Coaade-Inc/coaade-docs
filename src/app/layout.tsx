import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Press_Start_2P } from 'next/font/google';
import localFont from 'next/font/local';
import { Provider } from '@/components/provider';
import { SiteNavbar } from '@/components/site-navbar';
import { appName, siteUrl } from '@/lib/shared';
import './global.css';

const satoshi = localFont({
  src: [
    { path: './fonts/Satoshi-Variable.ttf', style: 'normal', weight: '300 900' },
    { path: './fonts/Satoshi-VariableItalic.ttf', style: 'italic', weight: '300 900' },
  ],
  variable: '--font-satoshi',
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

/** The pixel font coaade.com uses for its small tags */
const pressStart = Press_Start_2P({
  variable: '--font-press-start',
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Coaade Docs: Guides and reference for every Coaade product',
    template: `%s | ${appName}`,
  },
  description:
    'Official documentation for Coaade: Cloud IDE, Coaade Code, Copilot CTO, the Desktop App, the CLI, StrataFlow and the Coaade Cloud API.',
  applicationName: appName,
  authors: [{ name: 'Coaade Inc.', url: 'https://www.coaade.com' }],
  publisher: 'Coaade Inc.',
  openGraph: { type: 'website', siteName: appName, locale: 'en_US' },
  twitter: { card: 'summary_large_image', site: '@CoaadeInc', creator: '@CoaadeInc' },
  icons: {
    // The same icons as coaade.com
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#f1ece4',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${inter.variable} ${pressStart.variable} ${jetbrainsMono.variable} ${satoshi.className}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <Provider>
          <SiteNavbar />
          {children}
        </Provider>
      </body>
    </html>
  );
}
