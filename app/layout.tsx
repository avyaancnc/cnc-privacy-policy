import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteFooter, SiteHeader } from '@/lib/shell';
import { site } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  title: { default: `${site.appName} app | Support and policies`, template: `%s | ${site.appName}` },
  description: `Support, Privacy Policy and Terms & Conditions for the ${site.appName} mobile app by ${site.company}.`,
};

export const viewport: Viewport = { themeColor: '#1f2732' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" className="page">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
