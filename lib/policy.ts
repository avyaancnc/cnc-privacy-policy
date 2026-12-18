import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PLACEHOLDER_EMAIL, phoneDigits, site } from './site';

// Copies of the files the app shows in Settings (assets/html in the app's own
// folder). Change both together, so the app and the website say the same thing.
const POLICY_DIR = join(process.cwd(), 'assets', 'html');
const POLICY_FILES = ['privacy_policy.html', 'terms_and_conditions.html'] as const;

export type PolicyFile = (typeof POLICY_FILES)[number];

/** A policy file's <body>, without its comments and with its contacts as links. */
export function readPolicy(file: PolicyFile): string {
  // Comments go first: one of them mentions <body>.
  const source = readFileSync(join(POLICY_DIR, file), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const body = /<body[^>]*>([\s\S]*)<\/body>/i.exec(source)?.[1];
  if (!body?.trim()) throw new Error(`${file} has no <body> text.`);

  return body
    .replaceAll(site.email, `<a href="mailto:${site.email}">${site.email}</a>`)
    .replaceAll(site.phone, `<a href="tel:+${phoneDigits}">${site.phone}</a>`)
    .replaceAll(
      'policies.google.com/privacy',
      '<a href="https://policies.google.com/privacy" rel="noreferrer">policies.google.com/privacy</a>',
    );
}

/**
 * Stops a build that would publish wrong contact details: privacy and account
 * deletion requests carry personal information, so they must reach the company.
 * ALLOW_PLACEHOLDER_CONTACT=1 lets a build through for a local preview.
 */
export function checkContacts(): void {
  for (const file of POLICY_FILES) {
    const source = readFileSync(join(POLICY_DIR, file), 'utf8');
    for (const contact of [site.email, site.phone]) {
      if (!source.includes(contact)) {
        throw new Error(`assets/html/${file} does not give "${contact}", which lib/site.ts does. Make them match.`);
      }
    }
  }
  if (site.email === PLACEHOLDER_EMAIL && process.env.ALLOW_PLACEHOLDER_CONTACT !== '1') {
    throw new Error(
      `The contact email is still the placeholder ${PLACEHOLDER_EMAIL}. Set the company's real email in ` +
        'lib/site.ts and assets/html/*.html here, and in the app in assets/html/*.html and CompanyContact.',
    );
  }
}
