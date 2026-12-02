# giannarusso.dev

Personal portfolio of Gianna Russo, React Native developer and UI designer.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS 4
- Motion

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

## Environment

Copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` to the URL that receives the contact form as a JSON `POST`.

## Fonts

Allo is used under the SIL Open Font License 1.1.
