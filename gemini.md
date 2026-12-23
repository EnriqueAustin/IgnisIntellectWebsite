# Project Constitution: Ignis Intellect Website

## 1. Data Sources

The live content lives in code. Edit these, not this file:

- `web/data/business.ts`: contact details, legal info (registration/VAT/Information Officer), hours, place.
- `web/data/pricing.ts`: starting prices and care.
- `web/data/work.ts`: projects and websites.
- `web/public/llms.txt`: plain-text summary for AI assistants. Keep in sync with prices.
- `web/DESIGN_SYSTEM.md`: look, themes and rules.

Positioning: a software development and design studio. Business systems, apps and products first, then websites, then automation and AI.
West Coast and Cape Town, operating out of the Western Cape, with clients anywhere.
Past employers and their clients are never named on the site.

## 2. Behavioral Rules
- **Tone:** Plain-spoken, practical, outcome-focused. Talk about bookings, enquiries and hours saved, not buzzwords.
- **Honesty:** Every claim must be true and consistent across the site. Concept/demo work is labelled as such.
- **Constraints:**
    - **No Guessing:** Business logic must be explicit in `gemini.md` before coding.
    - **Reliability:** deterministic > probabilistic.
    - **Mobile-First:** Design must be responsive.
    - **SEO-First:** Meta tags, semantic HTML, and alt text are mandatory.
    - **Tech Stack:** Next.js (Static Export), Tailwind CSS, one WebGL effect on the home page (`components/Burn.tsx`).
    - **Placeholders:** Use explicit placeholders for API keys (e.g., Maps, Formspree).

## 3. Architectural Invariants
- **Layer 1 (Architecture):** SOPs in `architecture/`. One SOP per major component.
- **Layer 2 (Navigation):** Routing logic (Agent).
- **Layer 3 (Tools):** Deterministic Python scripts in `tools/`.
- **Golden Rule:** If logic changes, update SOP *before* code.
- **Frontend Architecture:**
    - `app/layout.tsx`: Metadata, font and structured data. `components/Shell.tsx` holds the header and footer.
    - `components/`: Shared UI components.
    - `data/`: Typed content files listed above.
    - `public/`: Static assets.

## 4. Maintenance Log
*Empty initially.*
