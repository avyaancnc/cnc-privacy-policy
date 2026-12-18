import { phoneDigits, site } from './site';

/** The company's email, phone and WhatsApp, as a list. */
export function ContactList() {
  return (
    <ul>
      <li>
        Email: <a href={`mailto:${site.email}`}>{site.email}</a>
      </li>
      <li>
        Phone: <a href={`tel:+${phoneDigits}`}>{site.phone}</a>
      </li>
      <li>
        WhatsApp:{' '}
        <a href={`https://wa.me/${phoneDigits}`} rel="noreferrer">
          {site.phone}
        </a>
      </li>
    </ul>
  );
}
