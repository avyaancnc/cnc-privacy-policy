import type { NextConfig } from 'next';
import { PHASE_PRODUCTION_BUILD } from 'next/constants';
import { checkContacts } from './lib/policy';

export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD) checkContacts();

  return {
    // Plain HTML files in out/, for any host: Vercel or the company's own server.
    output: 'export',
    // Writes privacy-policy/index.html, which every web server finds by itself.
    trailingSlash: true,
    images: { unoptimized: true },
  };
}
