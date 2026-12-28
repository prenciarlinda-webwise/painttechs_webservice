
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Tracking

Google Tag Manager is the only tag loader. The site gives it two dataLayer events and nothing else: `page_context` on every page view and `form_success` when the quote form hands a request to WhatsApp (`src/lib/tracking.ts`). Calls and emails are read by GTM from the links themselves, so every phone number and email address on a page goes through `src/components/tracking/PhoneLink.tsx` and `EmailLink.tsx`.

- `NEXT_PUBLIC_GTM_ID` must be set wherever `npm run build` runs (see `.env.example`). The build stops with an error when it is missing or malformed. `npm run dev` works without it and loads no tags.
- `npm test` runs the tracking tests. `npm run build && npm run test:rendered` checks the built pages for phone numbers or email addresses that are not links.
- A new `page.tsx` needs a line in `src/lib/pageType.ts`; the tests fail until it has one.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
