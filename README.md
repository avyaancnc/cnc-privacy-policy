# Avyaan Gold legal site

The public web pages the Play Store and App Store listings need, built with
Next.js as plain HTML files.

| Page | Where the stores ask for it |
| --- | --- |
| `/privacy-policy/` | Privacy Policy URL, in both stores |
| `/delete-account/` | Play Console, Data safety, account deletion URL |
| `/` | App Store Connect, Support URL |
| `/terms-and-conditions/` | Optional |

`/privacy-policy/` shows the policy alone, without links to the other pages.

The Privacy Policy and the Terms are read from `assets/html/` in this folder.
They are copies of the files the app shows in Settings, in the app's own
`assets/html/`. When you change one, change the other, then deploy this site again.

## Contact details

Before publishing, set the company's real email in `lib/site.ts` and
`assets/html/*.html` here, and in the app in `assets/html/*.html` and
`CompanyContact` (`lib/constants.dart`). `npm run build` stops while it is the
placeholder, or while the files in this folder disagree.

## Run and build

Needs Node.js 20.9 or newer.

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # writes out/
```

## Publish

**Vercel:** import the Git repository. If this folder is inside a larger
repository, set Root Directory to it.

**Your own server:** run `npm run build` and copy the contents of `out/` to the
web root of an HTTPS site, such as `app.avyaangold.com`.

The pages must open without a login, from any country, and stay online for as
long as the app is in the stores.
