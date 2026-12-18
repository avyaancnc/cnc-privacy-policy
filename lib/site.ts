// The details every page shows. assets/html/*.html here gives the same ones, and
// so does the app, in its CompanyContact (lib/constants.dart) and its own
// assets/html/*.html. Change them all together: the build stops if the policy
// pages here give a different email or phone, but it cannot check the app.

/** Stands in until the company's real email is set. The build refuses it. */
export const PLACEHOLDER_EMAIL = 'info@gmail.com';

export const site = {
  appName: 'Avyaan Gold',
  company: 'AVYAAN GOLD',
  // TODO: the company's real email, as the store listings give it.
  email: PLACEHOLDER_EMAIL,
  phone: '+91 9636936969',
};

/** The phone number's digits with the country code, for tel: and WhatsApp. */
export const phoneDigits = site.phone.replace(/\D/g, '');
