# Ignis design system

**Idea:** we turn paperwork into software. Ignis means fire, so the home page burns a real paper form away to show the app that replaced it. That is the one big piece of motion on the site. Keep everything else still.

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

## Layout

- `.sec` for section spacing, `.split` for heading beside text, `.duo` for a desktop and phone pair, `.wall` for a row of phones, `.sites` for website shots.
- The page's `Shell` theme must match its first section, because the header sits on top of it.

## Rules

- Show real screens. Demo data and demo sites are labelled as such.
- No icon cards, gradients, glow, badges, small caps labels above headings, or invented numbers.
- Tap targets at least 44px, visible focus, and nothing important that only shows with motion.

## Where content lives

`data/business.ts` for contact facts, `data/pricing.ts` for prices (repeat changes in `public/llms.txt`), `data/work.ts` for projects and websites.
