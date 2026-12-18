import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p>
        Go to <Link href="/">app support</Link> or our <Link href="/privacy-policy/">Privacy Policy</Link>.
      </p>
    </>
  );
}
