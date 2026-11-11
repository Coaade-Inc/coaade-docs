import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import localFont from 'next/font/local';
import { Provider } from '@/components/provider';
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
  icons: { icon: '/icon.svg' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f1ece4' },
    { media: '(prefers-color-scheme: dark)', color: '#0f0e0d' },
  ],
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${jetbrainsMono.variable} ${satoshi.className}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
