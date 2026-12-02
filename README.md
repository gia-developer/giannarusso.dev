# giannarusso.dev

Personal portfolio of Gianna Russo, React Native developer and UI designer.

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

## Fonts

Allo is used under the SIL Open Font License 1.1.
