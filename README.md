# Vanguard — Military & Defense News (Next.js)

A modern, fully responsive front-end for a military/defense news magazine,
built to closely follow the structure and design of foxiz.io's "Military"
demo theme. Built with Next.js 14 (App Router) and plain CSS (no UI
framework). All content is mock data in `lib/data.js` — swap it for a CMS
or API when you're ready to go live.

## What's included

- **Two-tier masthead** — a black utility bar (social links, tagline,
  search) sitting on a navy main nav bar with the logo, full category
  navigation and a red "Subscribe" button
- **Homepage**, laid out just like the foxiz Military demo:
  - a 3-column hero (a large lead story, two stacked secondary stories, and
    a "morning roundup" promo box + newsletter signup)
  - a dotted divider
  - full-width alternating image/text story rows
  - a 4-up "Special Features" grid with colored category badges overlaid
    on each image
  - a "More Stories" list next to a numbered "Most Popular" sidebar
- **Category pages** — `/category/[slug]`
- **Article detail pages** — `/post/[slug]` with author byline and related
  stories
- **Author pages** — `/authors` and `/author/[slug]`
- **Search** — full-screen live-search overlay plus `/search?q=...`
- **Subscribe popup**, mobile side menu, and static About / Contact /
  Privacy pages
- **Navy footer** — brand block, Helpful Links / Sections / Follow
  columns, and a search box, matching the foxiz footer

## Getting started

You'll need [Node.js](https://nodejs.org) 18 or later installed.

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in your browser. Any change you save in
`app/`, `components/` or `lib/` will hot-reload automatically.

To build for production:

```bash
npm run build
npm run start
```

## Project structure

```
app/                  Routes (App Router)
  page.js             Homepage
  category/[slug]/    Category listing pages
  post/[slug]/        Article detail pages
  author/[slug]/      Author profile pages
  authors/            All-authors page
  search/             Search results page
  about/ contact/ privacy/   Static pages
  layout.js           Root layout (header, footer, popup)
  globals.css         Design tokens + all component styles
components/           Header, Footer, cards, carousel, popup, search, etc.
lib/
  data.js             Mock categories / authors / posts + query helpers
  images.js           Placeholder photo URL helper
  SubscribeContext.js React context that opens/closes the subscribe popup
public/               Logo SVGs, favicon
```

## Making it your own (start here as a beginner)

1. **Colors & fonts** — open `app/globals.css` and look at the `:root {}`
   block near the top. Every color in the site is a CSS variable defined
   there (`--navy`, `--brick`, `--ink`, `--gold`, etc.) — change a value
   once and it updates everywhere.
2. **Homepage layout** — `app/page.js` assembles the hero, story rows,
   Special Features grid and More Stories/Most Popular section. Each piece
   is its own component (`HomeHero.js`, `BadgeCard.js`, `MostPopular.js`)
   if you want to reorder or restyle a section independently.
3. **Site name / logo** — the wordmark lives in `public/logo.svg` and
   `public/logo-inverse.svg` (plain text SVGs, easy to edit in any text
   editor). The page `<title>` and description are in `app/layout.js`.
4. **Categories & articles** — everything is in `lib/data.js`. Add a new
   object to the `posts` array to add an article; add one to `categories`
   to add a new section (a new `/category/...` page is generated
   automatically). The homepage always uses the newest posts, so a new
   article shows up there right away.
5. **Real images** — `lib/images.js` currently points at picsum.photos
   placeholder images. Replace the `photo()` function to point at your own
   image URLs, or swap in real URLs directly in `lib/data.js`.
6. **Forms** — `components/SubscribePopup.js`, the hero newsletter box in
   `components/HomeHero.js`, and `components/ContactForm.js` currently
   just show a local "success" state. Wire the `onSubmit` handlers up to a
   real API route or a service like Mailchimp/Formspree when you're ready.

## Notes

- No backend/API routes are included — this is a front-end-only build.
- Images use picsum.photos / i.pravatar.cc as deterministic placeholders;
  both hostnames are already allow-listed in `next.config.js`.

## Routing fix

Removed the conflicting `app/[section]/[subsection]` route. Category article URLs are handled by `app/[section]/[slug]`, so URLs use `/world/article-slug`, `/business/article-slug`, etc. This resolves the Next.js dynamic route error: `You cannot use different slug names for the same dynamic path`.
