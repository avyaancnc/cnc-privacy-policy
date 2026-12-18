'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from './site';

const links = [
  { href: '/', label: 'Support' },
  { href: '/privacy-policy/', label: 'Privacy Policy' },
  { href: '/terms-and-conditions/', label: 'Terms & Conditions' },
  { href: '/delete-account/', label: 'Delete Account' },
];

/** The Privacy Policy link opens the policy alone, with no way to other pages. */
function useStandalone(): boolean {
  return usePathname().startsWith('/privacy-policy');
}

export function SiteHeader() {
  const standalone = useStandalone();
  const logo = <Image src="/logo.png" alt={site.appName} width={130} height={96} priority />;

  return (
    <header className="header">
      {standalone ? (
        logo
      ) : (
        <Link href="/" aria-label={`${site.appName} support`}>
          {logo}
        </Link>
      )}
    </header>
  );
}

export function SiteFooter() {
  if (useStandalone()) return null;

  return (
    <footer className="footer">
      <nav aria-label="Pages">
        {links.map(({ href, label }) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
      <p>{site.company}</p>
    </footer>
  );
}
