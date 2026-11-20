import { Inter } from 'next/font/google';
import type { Metadata, Viewport } from 'next';
import { Provider } from '@/components/provider';
import { siteUrl } from '@/lib/shared';
import './global.css';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Afribase Docs',
    template: '%s | Afribase Docs',
  },
  description:
    'Documentation for Afribase: Postgres database, auth, storage, realtime, edge functions, app hosting, the Base1 AI builder and more.',
  applicationName: 'Afribase Docs',
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  openGraph: { siteName: 'Afribase Docs', type: 'website' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0f0f10' },
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
  ],
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
