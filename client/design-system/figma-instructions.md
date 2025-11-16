# Figma Import & Component Instructions

This file shows a step-by-step process to import tokens into Figma and then build a starter components page with motion/interaction specs.

Prerequisites
- Install Figma desktop or use Figma web
- Install the **Figma Tokens** plugin
- Install the **Motion** or **Smart Animate** features for prototyping

1) Import Tokens
- Open your Figma file and go to `Plugins → Figma Tokens`.
- Click `Import tokens` and paste the JSON from `client/design-system/tokens.json`.
- Group tokens into categories (colors, typography, spacing, radii, shadows, transitions).

2) Setup Styles
- Create Color Styles for each palette item (e.g., Primary / 500 → `--color-primary-500`).
- Create Text Styles mapping token sizes to Figma text styles (Body / MD → 16px Inter, Regular).
- Create Effect Styles for shadows (`shadow-md`, `shadow-lg`).

3) Build Core Components (Component frames should be Auto Layout enabled)
- Button (Primary)
  - Frame size: height 40–48px, horizontal padding 16px
  - Fill: `color-primary-500`, Text style: `md`, weight: 600
  - States: Default, Hover (raise by 2–4px, shadow-md, lighten background by ~6%), Pressed (scale 0.98)
  - Prototype: Add `While Hovering` micro-interaction to animate scale and shadow.

- Input
  - Frame: 40px height, padding 10px
  - Border radius: `radius-sm` (6–8px)
  - States: Default, Focus (shadow-md outline primary 400), Error (border danger)
  - Prototype: `On Focus` show floating label transition up and shrink.

- Card (PropertyCard)
  - Structure: Image (top), Meta area (title, location, price), Actions (buttons)
  - Elevation: shadow-sm default, shadow-md on hover with translateY -6px
  - Animate: On hover, show action icons (fade + slide) using Smart Animate.

- Navbar / Sidebar
  - Active states: Primary 500 and small indicator bar
  - Motion: slide-in for mobile drawer with ease-out cubic.

4) Create Motion Specs (Animations)
- Entrance: translateY 12px → 0, opacity 0 → 1, ease: `normal` (350ms)
- Hover micro: scale 1 → 1.03, shadow depth increases, ease: `fast` (200ms)
- Toast: slide from top/bottom with opacity, ease: `normal`

5) Prototype Interactions
- Use `While Hovering` for buttons, `On Click` for modals and toasts
- Use Smart Animate between component variants for smooth transitions

6) Export & Handoff
- Export tokens via the Figma Tokens plugin for dev in JSON format
- Export animated prototypes as GIFs or provide the transitions in the design README

Developer Handoff Tips
- Share token JSON and `client/src/styles/design.css` with developers
- Provide Tailwind config snippet (see `tailwind-integration.md`) and usage examples
- Include storybook or component previews if available

If you'd like, I can generate:
- A ready-to-import Figma tokens JSON file (already available as `tokens.json`)
- A step-by-step Figma file mockup (I cannot create a native `.fig` file here, but can produce an exhaustive page-by-page JSON guide you can follow to build the file quickly)
- Animated prototype export suggestions (GIF / Lottie) and corresponding CSS keyframes
