# giannarusso.dev

Personal portfolio of Gianna Russo, React Native developer and UI designer.

**Live site:** [giannarusso.dev](https://giannarusso.dev)

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS 4
- Motion
- Cloudflare Workers

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Structure

```
src/
  components/   shared UI pieces
  sections/     page sections, in order of appearance
  demos/        interactive demos used in the Work section
  constants/    static data and configuration
  locales/      English and Spanish copy
  i18n/         language context
  types/        shared types
  utils/        hooks and helpers
```

## Hosting

The site is a Cloudflare Worker with static assets. The Worker serves `dist/` and handles `POST /api/contact`, which sends each message by email through the `EMAIL` binding.

```bash
npm run preview
npm run deploy
```

Settings in Cloudflare:

- Email Routing enabled on `giannarusso.dev`, with the inbox that receives messages added as a verified destination address.
- `CONTACT_TO` secret with that inbox: `npx wrangler secret put CONTACT_TO`.
- `CONTACT_FROM` in `wrangler.jsonc`, an address on `giannarusso.dev`.
- Email Sending onboarded for `giannarusso.dev`, so messages are signed with SPF, DKIM and DMARC.
- Web Analytics enabled for the `giannarusso.dev` hostname with automatic setup. It is cookieless and needs no code.

## Automatic deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which type-checks, builds and deploys with Wrangler. It needs two repository secrets, `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. It can also be run by hand from the Actions tab.

## Campaign links

Links shared outside the site carry UTM parameters so each channel can be told apart:

```
https://giannarusso.dev/?utm_source=x&utm_medium=social&utm_campaign=launch
```

## Share assets

`public/og.png` (1200 × 630) is the link preview, and `public/favicon.ico`, `public/favicon-32.png` and `public/apple-touch-icon.png` are the icons.

## Fonts

Allo is used under the SIL Open Font License 1.1.
