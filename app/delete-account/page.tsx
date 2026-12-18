import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactList } from '@/lib/contact';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Delete your account',
  description: 'How to ask for your Avyaan Gold app account and its data to be deleted, and what is kept.',
};

const subject = `Delete my ${site.appName} app account`;
const body = [
  `Please delete my ${site.appName} app account and its data.`,
  '',
  'Name:',
  'Registered mobile number:',
  'Business (party) name:',
].join('\r\n');
const requestUrl = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export default function DeleteAccountPage() {
  return (
    <>
      <h1>Delete your account</h1>
      <p>
        You can ask {site.company} to delete your {site.appName} app account and its data at any time.
      </p>

      <h2>How to ask</h2>
      <ol>
        <li>Email us from your registered email address, or call or WhatsApp us from your registered mobile number.</li>
        <li>Give your name, registered mobile number and the business you order for.</li>
        <li>We check that the request is from you, delete the account, and tell you once it is done.</li>
      </ol>
      <p>
        <a className="button" href={requestUrl}>
          Email a deletion request
        </a>
      </p>
      <ContactList />

      <h2>What we delete</h2>
      <ul>
        <li>Your name, mobile number, email address and password. You can no longer sign in.</li>
        <li>Your wishlist.</li>
        <li>The link between you and any feedback you sent us, so it no longer shows who sent it.</li>
      </ul>
      <p>Your cart is kept only on your device. Signing out, or removing the app, deletes it.</p>

      <h2>What we keep</h2>
      <p>
        We keep the records of orders already placed, with the photos sent for them, and your business&apos;s own
        records for as long as tax, accounting and other laws require. We then delete them.
      </p>

      <h2>Deleting only some of your data</h2>
      <p>
        You can also ask us to delete something without closing your account, such as your wishlist or feedback. Contact
        us in the same way and tell us what to delete.
      </p>
      <p>
        More about your information is in our <Link href="/privacy-policy/">Privacy Policy</Link>.
      </p>
    </>
  );
}
