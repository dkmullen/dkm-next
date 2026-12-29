import type { Metadata } from 'next';
import localFont from 'next/font/local';
import SiteNav from '@/components/SiteNav';
import { SITE_URL } from '@/lib/config';
import './globals.css';

// Only the Light face, as in the original site. Bold requests render light too
// (see html { font-synthesis: none } in globals.css), so the look is unchanged.
const robotoMono = localFont({
  src: [
    { path: '../fonts/RobotoMono-Light.ttf', weight: '300', style: 'normal' },
    { path: '../fonts/RobotoMono-LightItalic.ttf', weight: '300', style: 'italic' },
  ],
  variable: '--font-roboto-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Dennis Mullen',
    template: '%s | Dennis Mullen',
  },
  description: 'Writing, favorite things and contact for Dennis Mullen, East Tennessee.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    types: { 'application/rss+xml': '/rss.xml' },
  },
};

// Runs before first paint so the saved theme is applied without a flash.
// No cookie means dark, which matches the original site.
// Only the theme class is touched, so the font class Next adds to <html> is kept.
const themeScript = `(function(){try{var m=document.cookie.match(/(?:^|; )dkm-theme=(light|dark)/);var t=m?m[1]:'dark';}catch(e){var t='dark';}var h=document.documentElement;h.classList.remove('dark','light');h.classList.add(t);})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${robotoMono.variable} dark`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteNav />
        <div className="content-wrapper">{children}</div>
      </body>
    </html>
  );
}
