# reasonBoard website

The public site for [reasonBoard](https://github.com/karin210/reasonboard): a SvelteKit landing page with a working demo of the decision page, an install walkthrough, and FAQ. reasonBoard is a local MCP server that turns a coding agent's project decision into an interactive browser page and returns the developer's click in the same turn.

## Stack

- SvelteKit 3, Svelte 5, Vite 8, TypeScript 6
- Self-hosted variable fonts: Inter (headings and text) and JetBrains Mono (code)
- Plain CSS with custom properties; no CSS framework, no client-side data fetching

## Commands

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server |
| `npm run check` | Run `svelte-kit sync` and `svelte-check` |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |

## Where things live

| Path | What it holds |
| --- | --- |
| `src/routes/+layout.svelte` | Fonts, global CSS, skip link, header, main, footer |
| `src/routes/[[lang=lang]]/` | Homepage and guide, in every language: `/`, `/guide`, `/es`, `/es/guide` |
| `src/routes/[[lang=lang]]/+page.svelte` | Homepage composition, in section order |
| `src/routes/+error.svelte` | 404 and 500 page with `noindex` |
| `src/routes/robots.txt/+server.ts` | Crawler policy, including explicit AI crawler allows |
| `src/routes/sitemap.xml/+server.ts` | XML sitemap |
| `src/routes/llms.txt/+server.ts` | Plain-text summary for AI agents |
| `src/lib/components/homepage/` | Hero, interactive demo, section components and feature visuals |
| `src/lib/components/global/` | Header, footer, SEO tags, icon set, code block, copy button |
| `src/lib/i18n/` | Locales, path helpers, the `i18n` object and the interface text in English and Spanish |
| `src/params.ts`, `src/hooks.server.ts` | Which `[[lang]]` values are valid, and `<html lang>` |
| `src/lib/data/` | Page copy, FAQ, features, block kinds, steps, principles, demo decision |
| `src/lib/utils/decision.ts` | Fit score, best-score and tone helpers for the demo |
| `src/styles/app.css` | Design tokens, light/dark themes, resets, buttons, badges |
| `static/og.png` | 1200×630 social preview image |
| `src/lib/assets/` | Logo (original PNG, SVG mark for light and dark backgrounds) and favicon |
| `src/lib/assets/example/` | Screenshots of the real decision view for the use case in "How it works" |
| `docs/` | Brand brief and design decisions |

Imports use `#lib/...` for `src/lib/...`. The mapping lives in `package.json` (`imports`) and `tsconfig.json` (`paths`); change both if you rename it.

## Languages

English is the default and has no URL prefix; Spanish lives under `/es`. The URL alone decides the language: there is no cookie and no automatic redirect. The header links each page to its other language.

- Short interface text: `src/lib/i18n/messages/en.ts` and `es.ts`. `Messages` is inferred from `en.ts`, so a key missing from `es.ts` fails `npm run check`. `RichText.svelte` renders `` `code` `` and `**bold**` in them.
- Lists (FAQ, features, steps...): `src/lib/data/`, as `Record<Locale, ...>`.
- Guide sections: both languages sit in the same component, in an `{#if i18n.locale === 'es'}` block. The type check can't compare these, so edit both.
- Internal links go through `i18n.href('/guide')`, so they keep the current language.
- `i18n.locale` and `i18n.messages` change without remounting components: read them in the template or in `$derived`.
- The guide keeps reasonBoard's own labels (**Stop task**, **Dive into →**) in English, because its interface is in English.

## Content rules

- Keep claims accurate to reasonBoard today: it is a public beta on npm (`npx reasonboard setup`), it does not write ADRs or structured output yet, and a recommendation is never preselected.
- Do not add invented customers, logos, counts, benchmarks, URLs or testimonials.
- The screenshots in "How it works" are captures of the real view, made from the product repository's `examples/monorepo-vs-split.json` in each language and colour scheme. Retake them when that interface changes; the terminal beside them is drawn in `UseCase.svelte`.
- The zustand vs jotai decision in `src/lib/data/demo.ts` is an illustrative example, not a customer story.
- Update every language when you change copy.
- Update `site.ts`, `faq.ts`, the section data and `llms.txt` together when reasonBoard's behavior changes.

## Deployment

`vite.config.ts` uses `@sveltejs/adapter-auto`; add the adapter for your target host when you deploy. Canonical URLs, Open Graph tags, `robots.txt`, `sitemap.xml` and `llms.txt` are built from the request origin, so no production domain is hardcoded. Behind a reverse proxy, configure your adapter's public origin (for example `ORIGIN` with `adapter-node`) so those URLs use the public scheme and host.

## SEO and AI discoverability

The homepage is server-rendered. `Seo.svelte` outputs the title, description, canonical URL, Open Graph/Twitter tags and JSON-LD (`WebSite`, `SoftwareApplication`, `FAQPage`). `robots.txt` explicitly allows major AI crawlers, `sitemap.xml` lists every page in every language with its `hreflang` alternates (also in each page's `<head>`), and `llms.txt` (English only) summarises the product, tools, install steps, privacy limits and links.
