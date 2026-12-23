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
| `src/lib/utils/paths.ts` | Adds and removes the base path the site is served from |
| `src/styles/app.css` | Design tokens, light/dark themes, resets, buttons, badges |
| `static/og.png` | 1200×630 social preview image |
| `src/lib/assets/` | Logo (original PNG, SVG mark for light and dark backgrounds), favicon, and the GitHub and npm icons |
| `src/lib/assets/example/` | Screenshots of the real decision view for the use case in "How it works" |
| `docs/` | Brand brief and design decisions |

Imports use `#lib/...` for `src/lib/...`. The mapping lives in `package.json` (`imports`) and `tsconfig.json` (`paths`); change both if you rename it.

## Languages

English is the default and has no URL prefix; Spanish lives under `/es`. The URL alone decides the language: there is no cookie and no automatic redirect. The header links each page to its other language.

- Short interface text: `src/lib/i18n/messages/en.ts` and `es.ts`. `Messages` is inferred from `en.ts`, so a key missing from `es.ts` fails `npm run check`. `RichText.svelte` renders `` `code` `` and `**bold**` in them.
- Lists (FAQ, features, steps...): `src/lib/data/`, as `Record<Locale, ...>`.
- Guide sections: both languages sit in the same component, in an `{#if i18n.locale === 'es'}` block. The type check can't compare these, so edit both.
- Internal links go through `i18n.href('/guide')`, so they keep the current language and the base path.
- `i18n.locale` and `i18n.messages` change without remounting components: read them in the template or in `$derived`.
- reasonBoard's page links to anchors of the guide from its **?** buttons (`HELP` in the product repository's `ui/shared.js`): keep the `id`s of the guide's sections, headings and terms, or change both.
- The guide keeps reasonBoard's own labels (**Stop task**, **Dive into →**) in English, also in Spanish, where the app now translates them.

## Content rules

- Keep claims accurate to reasonBoard today: it is a public beta on npm (`npx reasonboard setup`), the agent, not reasonBoard, writes the decision records (ADRs), tool results are not structured output yet, and a recommendation is never preselected.
- Do not add invented customers, logos, counts, benchmarks, URLs or testimonials.
- The screenshots in "How it works" are captures of the real view, made from the product repository's `examples/monorepo-vs-split.json` in each language and colour scheme. Retake them when that interface changes; the terminal beside them is drawn in `UseCase.svelte`.
- The zustand vs jotai decision in `src/lib/data/demo.ts` is an illustrative example, not a customer story.
- Update every language when you change copy.
- Update `site.ts`, `faq.ts`, the section data and `llms.txt` together when reasonBoard's behavior changes.

## Deployment

Pushing to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). In the repository settings, **Pages → Source** must be **GitHub Actions**.

The build is fully static (`@sveltejs/adapter-static`): pages, `robots.txt`, `sitemap.xml` and `llms.txt` are generated once, and `404.html` handles unknown URLs. Two environment variables set its address, and the workflow fills both from the Pages settings, so a custom domain set there needs no code change:

| Variable | Example | Without it |
| --- | --- | --- |
| `BASE_PATH` | `/reasonBoard-website` | The site expects to be at the domain root |
| `SITE_ORIGIN` | `https://karin210.github.io` | Canonical URLs, Open Graph tags, `sitemap.xml` and `llms.txt` use a placeholder origin |

Internal URLs must include the base path: use `i18n.href()`, or `withBase()` from `src/lib/utils/paths.ts` for files such as `/llms.txt`.

## SEO and AI discoverability

Every page is prerendered to HTML. `Seo.svelte` outputs the title, description, canonical URL, Open Graph/Twitter tags and JSON-LD (`WebSite`, `SoftwareApplication`, `FAQPage`). `robots.txt` explicitly allows major AI crawlers, `sitemap.xml` lists every page in every language with its `hreflang` alternates (also in each page's `<head>`), and `llms.txt` (English only) summarises the product, tools, install steps, privacy limits and links.
