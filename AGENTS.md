# Signal & Ko. — Project UI/UX & Engineering Rules

## Source of Truth
This project implements **Signal & Ko. — The Complete Website Blueprint (v1.0)**:
- **Concept**: *The Art of Influence* — contemporary creative studio crossed with an independent culture magazine.
- **Core audiences**: Brands (campaign brief intake), Creators (private-by-default network registration), and Agency Admins (protected CRM & shortlisting).
- **True multi-page architecture**: Dedicated routes/pages for `/`, `/about`, `/services`, `/creators`, `/join-as-creator`, `/work`, `/brands`, `/start-a-campaign`, `/contact`, `/privacy`, `/terms`, and `/admin`. Never collapse the site into a single scrolling brochure.

## Non-Negotiable Content & Privacy Rules
1. **Zero fabricated proof**: Never invent client names, logos, testimonials, campaign metrics, team size, or years of experience. Use clearly labelled placeholders until genuine owner data is supplied.
2. **Creator privacy by default**: Submitted creator profiles are private by default. Never expose phone numbers, email addresses, rates, or private analytics publicly without separate explicit permission.
3. **Official agency socials**: Display **LinkedIn and X only** for Signal & Ko. official channels (creator registration forms support broader platforms).
4. **Inquiry wording**: Always clarify that submitting a brand brief is a campaign inquiry, not a confirmed booking or guarantee of creator availability.

## Visual Direction & Design System
- **Palette**:
  - Core Ink: `#111117` (Deep Charcoal)
  - Base Canvas: `#F7F2E9` (Warm Ivory)
  - Signature Accent: `#F04452` (Signal Red)
  - Creative Accents (use intentionally, never all in one section): `#7257E8` (Electric Violet), `#426BFF` (Cobalt Blue), `#C8F169` (Fresh Lime)
  - Soft Neutral: `#EEEAF8` (Pale Lavender)
- **Typography**: `Space Grotesk` / `Sora` (display & uppercase tracked labels), `Manrope` / `Inter` (16–18px body), `Playfair Display` (sparing editorial accent). Use responsive `clamp()`.
- **Design Language**: Asymmetric editorial grids, oversized type, colour-blocked sections, subtle Signal/Wave motif, fast accessible motion (`prefers-reduced-motion` respected). Avoid generic stock handshakes, template gradients, and uniform rounded card grids.

## Integrated UI/UX & Figma Skill Workflow
Always load the relevant project skills in `.agents/skills/` before executing UI/UX work:
1. `ux-research` -> `wireframing` -> `design-systems` -> `component-libraries` -> `ui-design` -> `prototyping`
2. Always audit with `accessibility` and `responsive-design` (plus `modern-web-guidance` for HTML/CSS/JS)
3. Use `figma-workflow` + `figma-*` skills when syncing or generating Figma libraries/screens
4. Polish and de-slop with `charles-unslop`, `charles-polish`, `ui-principles`, and `ux-motion`.
