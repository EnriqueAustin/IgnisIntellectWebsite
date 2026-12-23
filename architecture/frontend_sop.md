# Frontend SOP

The look and its rules are in `web/DESIGN_SYSTEM.md`. This file covers how the code is laid out.

- `web/app/`: one folder per page. Case pages come from `app/work/[slug]` and `data/work.ts`.
- `web/components/`: `Shell` (header and footer), `Header`, `Mark` (logo), `Burn` (home page effect), `Geyser`, `Brief` (contact form), `Pic` (images, with phone crops). `Journey`, `Rooms`, `PaperToApp` and `DamageMap` each belong to one project page.
- `web/data/`: all facts, prices and projects. Pages read from here.
- `web/public/work/`: screenshots as webp.

Rules:
- Server Components by default. `"use client"` only for the interactive parts.
- Shared styles are classes in `globals.css` that read the theme variables. One-off layout uses Tailwind utilities.
- The site is a static export, so nothing may depend on a server or on the build date.
- Moved or removed pages need a line in `web/public/_redirects`.
