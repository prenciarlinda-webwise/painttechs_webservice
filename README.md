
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

Google Tag Manager is the only tag loader. The site gives it two dataLayer events and nothing else: `page_context` on every page view, and `form_success` after a server has confirmed a form (`src/lib/tracking.ts`). Calls, emails and WhatsApp chats are read by GTM from the links themselves, so every one of them on a page goes through `src/components/tracking/PhoneLink.tsx`, `EmailLink.tsx` or `WhatsAppLink.tsx`.

The quote form posts to no server: its button is a WhatsApp link with the request already written. It counts as a WhatsApp click and pushes no `form_success`, so nothing on the site pushes that event today.

Required variables. `npm run build` first runs `scripts/check-env.mjs`, which stops the build and names every one that is missing or malformed (the list is `src/lib/required-env.mjs`):

| Variable | What it is | Where to set it |
|---|---|---|
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container ID | Environment variables of the hosting panel, any CI that builds the site, `.env.local` for a local build |

The value is put into the pages when they are built, so a changed value needs a new build. Build with `npm run build`, not `next build`, which skips the check. `npm run dev` works without the variable and loads no tags.

- `npm test` runs the tests and `npm run typecheck` checks the types of the site and of the tests. `npm run build && npm run test:rendered` checks the built pages for phone numbers or email addresses that are not links, and for WhatsApp links without a location.
- A new `page.tsx` needs a line in `src/lib/pageType.ts`; the tests fail until it has one.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
