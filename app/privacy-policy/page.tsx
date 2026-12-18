import type { Metadata } from 'next';
import { readPolicy } from '@/lib/policy';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What information the Avyaan Gold app collects, how it is used and shared, and how to have it deleted.',
};

export default function PrivacyPolicyPage() {
  return <article dangerouslySetInnerHTML={{ __html: readPolicy('privacy_policy.html') }} />;
}
