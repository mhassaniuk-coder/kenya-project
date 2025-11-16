# Design System — Figma + Code

This folder contains the design tokens and guidance to create a modern, animated UI/UX in Figma and to integrate the look-and-feel into the React app.

How to import tokens into Figma (recommended):

1. Install the Figma Tokens plugin.
2. Open the plugin and choose "Import Tokens" → paste the JSON from `tokens.json`.
3. The colors, typography, spacing and radii will be created as token sets.

Design guidance highlights:

- Primary palette: cool indigo for trust and clarity. Use `primary.500` for main CTAs.
- Accent palette: warm orange (`secondary.500`) for highlights and dangerous actions.
- Typography: Inter (or system sans) with sizes in `tokens.json`. Use `md` for body text.
- Spacing scale: use `spacing.md` (16px) as base unit.
- Corner radii: `md` for cards and inputs, `lg` for modals.
- Shadows: `md` for elevation of cards, `lg` for modals and overlays.

Animations & motion:

- Use subtle entrance with translateY 8–16px and opacity from 0 → 1 with `normal` transition.
- Use micro-interactions on hover (scale 1.03) and focus (outline + shadow).
- Use `fast` for hover/press and `normal` for page-level transitions.

Figma component checklist to create:

- Buttons (Primary, Secondary, Ghost) with states: default, hover, pressed, disabled
- Inputs & selects (with focus and error states)
- Cards (list, property card) with image, metadata and actions
- Navbars and sidebars with active states
- Modals and toasts
- Data tables and pagination controls

Next steps for code integration (optional):

- Add CSS variables to `:root` (I provided `client/src/styles/design.css`) to mirror tokens.
- Update Tailwind config to reference the token colors (if using Tailwind). See `client/tailwind.config.js`.
- Start updating shared components in `client/src/components/common/` to use variables or Tailwind tokens.

If you want, I can:
- Generate a Figma file export (JSON tokens + a starter components page) you can import
- Begin replacing styles in selected components (e.g., `Header`, `Footer`, `PropertyCard`)
- Create Tailwind config overrides and small component style PRs

Tell me which of the above you'd like me to do next.