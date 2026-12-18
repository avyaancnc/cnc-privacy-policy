import type { Metadata } from 'next';
import { readPolicy } from '@/lib/policy';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'The terms for using the Avyaan Gold app and placing orders in it.',
};

export default function TermsPage() {
  return <article dangerouslySetInnerHTML={{ __html: readPolicy('terms_and_conditions.html') }} />;
}
