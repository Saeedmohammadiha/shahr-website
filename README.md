# Shahr landing page starter

A Next.js App Router landing page with TypeScript, Tailwind CSS v4, and a Base UI accordion. Use Node.js 22.13 or newer and the pnpm version pinned in `package.json`.

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Checks

```sh
pnpm lint
pnpm typecheck
pnpm format:check
pnpm build
```

Run `pnpm format` to apply ESLint fixes to JavaScript and TypeScript and Prettier formatting to other files. Run `pnpm start` to serve the production build.

## Public indexing

Set `SITE_URL` to the verified public HTTPS origin before running the production build. Leave it unset for preview builds so they emit `noindex` and an empty sitemap.

For a local Lighthouse SEO audit, run `pnpm audit:seo` and audit `http://127.0.0.1:3100`. The command builds and serves an indexable copy bound to your machine. Rebuild with the public origin before deploying.

Before enabling public indexing, confirm that the earning rules and offers are approved for publication. Check the homepage, `/robots.txt`, and `/sitemap.xml` on the deployed origin, then submit the sitemap in Search Console.
