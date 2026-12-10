# TEMA — Georgian Restaurant website

@AGENTS.md

Website of **TEMA**, the first Georgian restaurant in Navoi, Uzbekistan. Live: https://tema-navoi.vercel.app (Vercel, auto-deploys every push to `main`).

## Stack and commands

- Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4, package manager **pnpm**.
- This Next.js version has breaking changes compared with older docs. Before using an API you are unsure of (fonts, images, metadata, routing), read `node_modules/next/dist/docs/`.

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm exec tsc --noEmit
pnpm lint
pnpm build
```

## Map

| Path | What |
|---|---|
| `src/app/page.tsx` | homepage: hero, about, dishes, booking, location, Instagram, footer |
| `src/app/data.ts` | dishes (name, price in so'm, image), links, `formatPrice` |
| `src/app/layout.tsx` | fonts (Cormorant Garamond + Manrope, Cyrillic), metadata |
| `src/app/globals.css` | design tokens |
| `src/components/` | Header (burger menu), BookingForm, Photo, Icon, MapBlock, SectionTitle |
| `public/images/` | site photos (AI-generated placeholders) |
| `public/brand/` | logo used by the site |
| `docs/brand/` | master logo SVG/PNG, 23 line icons (24px, stroke 1.5, currentColor) |
| `docs/mockups/` | approved design: `A1-bosh-sahifa-toliq.png` (desktop), `A-tungi-ziyofat.png` (phone feel), `DECISIONS.md` |
| `docs/restaurant-info.md` | known facts about the restaurant and what is still unknown |

## Design contract (approved direction A «Тунги зиёфат», 10.12.2026)

- Background `#16191b`, panels `#2B3034`, text white, muted `#A9B0B5`, red `#C8102E` **only** on buttons, small accents and the logo cloche, hairlines `rgba(255,255,255,0.14)`.
- Thin serif headings (Cormorant Garamond), Manrope body, a thin hairline after each section title, dark moody food photography.
- The approved mockup is the reference. Do not restyle, add or remove sections on your own: propose the change with a picture first and get the owner's yes.
- Must work at **1440 px** and **390 px** (no horizontal scroll, sticky «Стол буюртма» bar on phone).

## Content rules

- All site copy is plain Uzbek **Cyrillic** (e.g. «Стол буюртма», «Манзил»). A Russian version is planned, not built.
- Placeholders that must never be presented as real: dish prices (marked «намуна нарх»), phone `+998 __ ___ __ __`, opening hour `__:00`, all photos (AI-generated). Real data comes from the restaurant owner.
- Known facts: Навоий, Ёшлик кўчаси, 6-қават · open until 00:00 · map point 40.093731, 65.375869 · Instagram @tema.rest.navoi.
- The booking form sends nothing yet (shows a "coming soon" note). Do not wire it to any service without the owner's decision.

## Working rules

- Work on a branch and open a pull request; Vercel builds a preview for every PR. `main` is production.
- Before saying a change is done: `tsc --noEmit`, `lint`, `build` pass, and you looked at the page at 1440 and 390.
- Never commit secrets (`.env*`, tokens). Never send real messages (Telegram, SMS) to the restaurant while testing.
- Keep diffs small; do not reformat or rename unrelated code.

## Backlog (next useful work)

1. Russian version (ЎЗ | РУ switch already in the header).
2. Booking → Telegram bot for the restaurant (needs owner's bot/chat; test in a separate test chat).
3. Real phone number, opening hours, menu and prices from the owner.
4. Real photos of the hall and dishes instead of AI images.
5. Bigger / simpler logo in the header (subtitle is hard to read at header size).
6. Full menu page and bar page.
7. Own domain (paid — owner decides).
