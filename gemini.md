# Project Constitution: Ignis Intellect Website

## 1. Data Sources

The live content lives in code. Edit these, not this file:

- `web/data/business.ts`: contact details, legal info (registration/VAT/Information Officer), hours, locations, stats, booking URL.
- `web/data/servicesData.ts`: services, features and rand pricing.
- `web/data/site.json`: SEO title/description, navigation, portfolio projects (each with `type`: client | product | concept), testimonials.
- `web/public/llms.txt`: plain-text summary for AI assistants. Keep in sync with prices.

Positioning: websites and WhatsApp AI assistants for South African hospitality, trade and service businesses.
Based in Vredenburg (West Coast) and Paarl (Cape Winelands); serving Cape Town, South Africa and remote international clients.

## 2. Behavioral Rules
- **Tone:** Plain-spoken, practical, outcome-focused. Talk about bookings, enquiries and hours saved, not buzzwords.
- **Honesty:** Every claim must be true and consistent across the site. Concept/demo work is labelled as such.
- **Constraints:**
    - **No Guessing:** Business logic must be explicit in `gemini.md` before coding.
    - **Reliability:** deterministic > probabilistic.
    - **Mobile-First:** Design must be responsive.
    - **SEO-First:** Meta tags, semantic HTML, and alt text are mandatory.
    - **Tech Stack:** Next.js (Static Export), Tailwind CSS, Material Symbols (icons, subset via scripts/generate-icon-list.mjs), CSS animations.
    - **Placeholders:** Use explicit placeholders for API keys (e.g., Maps, Formspree).

## 3. Architectural Invariants
- **Layer 1 (Architecture):** SOPs in `architecture/`. One SOP per major component.
- **Layer 2 (Navigation):** Routing logic (Agent).
- **Layer 3 (Tools):** Deterministic Python scripts in `tools/`.
- **Golden Rule:** If logic changes, update SOP *before* code.
- **Frontend Architecture:**
    - `app/layout.tsx`: Root layout with Navbar/Footer.
    - `components/`: Atomic UI components (Hero, Card, Button).
    - `data/`: JSON files mirroring the schema above.
    - `public/`: Static assets.

## 4. Maintenance Log
*Empty initially.*
