# Shahr landing page starter

A Next.js App Router landing page with TypeScript, Tailwind CSS v4, and a Base UI accordion. Use Node.js 22.13 or newer and the pnpm version pinned in `package.json`.

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Customize and deploy

- Edit the landing page in `app/page.tsx` and the FAQ in `features/faq.tsx`. Use `ui-kit/` for shared UI components.
- Update the name, title, and description in `app/site.ts`.
- Copy `.env.example` to `.env.local` for local configuration. Set `SITE_URL` to the public HTTPS origin at build time to enable the canonical URL. Leave it unset on previews so the pages emit `noindex`.
- For new public pages, set a unique title, description, and canonical path.

## Checks

```sh
pnpm lint
pnpm typecheck
pnpm format:check
pnpm build
```

Run `pnpm format` to apply Prettier and `pnpm start` to serve the production build.
