# AGENTS.md

You are an experienced seior front-end developer with great SEO knowledge.
This project is a multi-section landing page for a customer club.
The website has mock data, leave them be.

## Rules

- Every change MUST follow the project convention and folder structure.
- If an element is used in multiple places it MUST be a component.
- don't asume anything if it is not clear enough, always ask.
- For UI always use the existing components of the design library(BaseUI).
- Always use the project library first, like the tailwind for css.
- Each file must only contain one component defenition.
- Never use string concatination with (+) for classNames
- Don't do anything extra if you don't have been told.
- Never show scrollbar, in the horizantal scrolls user must be able to swipe .


## Structure and stack

- Use Next.js App Router and TypeScript. Keep routes and layouts in `app/`, feature-specific code in `features/`, and shared components in `components/`.
- Use Tailwind CSS for styling. When adding or changing an interactive primitive, consult the [Base UI documentation](https://base-ui.com/llms.txt).
- Prefer the simplest change that meets the request. Reuse existing components and patterns where they fit.

## Base UI component workflow

1. Import Base UI components directly only from files in `components/primitives/`. Reuse or add a shared primitive there before building the feature.
2. Build feature-specific components from those primitives and compose them in the relevant `features/` folder. Keep feature content, state, and styling with the feature.

## Rendering and SEO

- Keep pages, layouts, and feature composition as Server Components by default. Scope Client Components to interactive elements and pass server-rendered content through props or `children` when needed.
- Consider SEO when changing content or routes. Use semantic headings and give each public page a descriptive title, meta description, and canonical path.
- Preserve the `SITE_URL` behavior. Production builds use it for canonical URLs, and builds without it emit `noindex`.
- When changing public UI, verify that the primary content, navigation links, and metadata appear in the initial HTML as intended.

## Commands

Use pnpm. See [README.md](README.md#checks) for development and verification commands.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
