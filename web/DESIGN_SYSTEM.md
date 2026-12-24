# Ignis design system

**Idea:** we turn paperwork into software. Ignis means fire, so the home page burns a real paper form away to show the app that replaced it. That is the one big piece of motion on the site. Keep everything else still.

**Logo:** `components/Mark.tsx`, a page burning away from its corner. One colour, always the text colour. The icon files in `app/` use the same shape.

## Colour

Tokens and themes live in `app/globals.css`. A section sets `data-theme`, and text, buttons and links follow.

| Theme | Use |
|---|---|
| ember | Home hero, Services hero, Contact, footer. Text on it is char, never white. |
| char | Dark sections, WFH Plumbing |
| ash, white | Everyday sections, alternating |
| fieldio, propertyos, aeroglow | Each project owns a full-width field of its own colour |

A new project gets its own theme there, plus its name in `Theme` (`data/work.ts`) and `ThemeName` (`components/Shell.tsx`).

## Type

Mona Sans only. Headings are wide (118%) and heavy (800). Big list rows are light (300). Body is 17px.

Use these sizes and no others: `--t-sm` (labels, captions), body, `--t-md` (`.lede`), `--t-lg` (h3, `.text-lg-step`), `--t-xl` (h2, `.statement`), `--t-2xl` (h1, product names). The last three are capped by screen width so large text settings don't push the page sideways.

## Layout

- Spacing steps: `--s-3`, `--s-4`, `--s-5`, `--gap` (between sections), `--top` (page tops), `--col` (between columns), `--pad` (page edge).
- Phone layout is below 700px. Tablets get the full menu and two columns.
- `.sec` for section spacing, `.split` for heading beside text, `.split-top` for a heading that stays put beside a list, `.statement` for one large paragraph, `.duo` for a desktop and phone pair, `.wall` for a row of phones, `.sites` for website shots.
- The page's `Shell` theme must match its first section, because the header sits on top of it.

## Project pages

Order: opening, what it replaced, one section only that project has, what we decided and why, screens, what we did. The own section is `Journey` (Fieldio), `Rooms` (PropertyOS), `PaperToApp` (WFH) or `DamageMap` (AeroGlow). A new project needs one of its own, and every decision must be true of the product.

A desktop screenshot also needs a close-up `crop` for phones, 780px wide, showing text at a readable size.

## Service pages and guides

- Service pages: opening, why, proof only that service has (`PROOF` in `app/services/[slug]/page.tsx`), what you get, price, questions, other services.
- Guides use `components/Guide.tsx` and say only what we've done or can back up. Add new ones to `guides` in `data/services.ts` so the footer and sitemap pick them up.
- Every page builds its metadata with `pageMeta` in `lib/seo.ts`. Keep titles under 43 characters, because " | Ignis Intellect" is added, and descriptions under 160.
- One West Coast page only. Don't copy it per town.
- Project share images are in `public/og/`, 1200 by 630, named after the project's slug.

## Rules

- Show real screens. Demo data and demo sites are labelled as such.
- No icon cards, gradients, glow, badges, small caps labels above headings, or invented numbers.
- Tap targets at least 44px, visible focus, and nothing important that only shows with motion.

## Where content lives

`data/business.ts` for contact facts, `data/pricing.ts` for prices (repeat changes in `public/llms.txt`), `data/work.ts` for projects and websites, `data/services.ts` for services and the list of guides.
