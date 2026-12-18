import Link from 'next/link';
import { ContactList } from '@/lib/contact';
import { site } from '@/lib/site';

export default function SupportPage() {
  return (
    <>
      <h1>{site.appName} app support</h1>
      <p>
        The {site.appName} app is for {site.company}&apos;s registered business customers to browse our jewellery
        designs, place orders and follow them.
      </p>

      <h2>Contact us</h2>
      <p>For help with the app, an order or your account, reach {site.company} here:</p>
      <ContactList />

      <h2>Common questions</h2>
      <p>
        <strong>How do I get an account?</strong>
        <br />
        We create each account for our business customers. Contact us to ask for one.
      </p>
      <p>
        <strong>I forgot my password.</strong>
        <br />
        Contact us from your registered mobile number or email, and we will set a new one for you.
      </p>
      <p>
        <strong>How do I change or cancel an order?</strong>
        <br />
        Contact us as soon as possible with the order number. We can make changes only before its production starts.
      </p>
      <p>
        <strong>How do I delete my account?</strong>
        <br />
        See <Link href="/delete-account/">Delete your account</Link>.
      </p>
      <p>
        <strong>How is my information used?</strong>
        <br />
        See our <Link href="/privacy-policy/">Privacy Policy</Link>.
      </p>
    </>
  );
}
