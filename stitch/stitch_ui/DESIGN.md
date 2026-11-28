---
name: Linear Engineering Portfolio
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#484553'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#797585'
  outline-variant: '#cac4d6'
  surface-tint: '#6546c8'
  primary: '#5b3bbe'
  on-primary: '#ffffff'
  primary-container: '#7456d8'
  on-primary-container: '#f5eeff'
  inverse-primary: '#ccbdff'
  secondary: '#6243c7'
  on-secondary: '#ffffff'
  secondary-container: '#7b5ee1'
  on-secondary-container: '#fffbff'
  tertiary: '#7b4a00'
  on-tertiary: '#ffffff'
  tertiary-container: '#9d5f00'
  on-tertiary-container: '#ffeedf'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e7deff'
  primary-fixed-dim: '#ccbdff'
  on-primary-fixed: '#1f0060'
  on-primary-fixed-variant: '#4d29af'
  secondary-fixed: '#e7deff'
  secondary-fixed-dim: '#ccbeff'
  on-secondary-fixed: '#1e0060'
  on-secondary-fixed-variant: '#4c29b0'
  tertiary-fixed: '#ffdcbb'
  tertiary-fixed-dim: '#ffb869'
  on-tertiary-fixed: '#2c1700'
  on-tertiary-fixed-variant: '#673d00'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
  surface-canvas: '#FFFFFF'
  surface-subtle: '#F8F8FC'
  surface-card: '#FFFFFF'
  accent-tint: '#F1EDFC'
  accent-hover: '#6243C7'
  text-primary: '#171717'
  text-muted: '#737373'
  border-subtle: '#EAEAEA'
  border-strong: '#D4D4D8'
typography:
  display-hero:
    fontFamily: Inter
    fontSize: 56px
    fontWeight: '600'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 30px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: -0.005em
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0em
  label-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: -0.005em
  label-mono:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
  space-2xl: 4rem
---

## Brand & Style

This design system establishes a high-precision, minimalist digital engineering identity influenced by the rigorous aesthetics of Linear, Vercel, and Stripe. Built for an elite software engineer, it communicates extreme craft, technical competence, and architectural clarity.

The visual direction centers on technical minimalism:
- **Controlled Palette:** Monochromatic gray surfaces broken solely by an intentional, sharp violet accent (`#7456D8`).
- **Surface Architecture:** Crisp 1px structural boundaries (`#EAEAEA`) replace heavy elevation, establishing hierarchy through disciplined line work, whitespace, and tonal contrast.
- **Atmosphere:** Clean, confident, and utilitarian. Every pixel feels calculated, avoiding decorative noise in favor of density control, tight typographic tracking, and high information clarity.

## Colors

The color palette pairs pure light-surface neutrality with surgical violet focal points:

- **Primary Violet (`#7456D8`):** Reserved strictly for high-value interactions, primary CTAs, active states, key metric highlights, and subtle interactive glows.
- **Hover Violet (`#6243C7`):** Deepened chromatic tone providing crisp physical response on interactive states.
- **Tint Violet (`#F1EDFC`):** Low-contrast violet wash for badge fills, selected table rows, and active navigation indicators.
- **Surfaces (`#FFFFFF` & `#F8F8FC`):** Pure white acts as the canvas and raised card planes; the cool tinted neutral (`#F8F8FC`) is used for section segmentation, code blocks, and canvas backing.
- **Text Layers:** `#171717` delivers crisp, non-harsh contrast for headlines and primary content; `#737373` handles metadata, labels, and timestamps.
- **Borders (`#EAEAEA`):** Hairline precision borders demarcate modular structures without visually weighing down layouts.

## Typography

Typography relies on negative tracking at scale to produce the iconic Linear/Vercel mechanical refinement:

- **Optical Rhythm:** Headings feature tight negative letter-spacing (`-0.02em` to `-0.03em`) and disciplined line-heights, preventing float and anchoring reading speed.
- **Editorial Contrast:** Clear sizing steps separate macro structural headlines (`56px`/`32px`) from dense technical body content (`14px`), allowing projects, architecture logs, and code snippets to coexist naturally.
- **Monospaced Utility:** Code blocks, technical tags, commit hashes, and status metrics should adopt a tabular monospace fallback (`JetBrains Mono`, `ui-monospace`, `monospace`) at `11px` to `12px` using uppercase letter-spacing for micro-tags.

## Layout & Spacing

Layouts follow a clean, centered 12-column fixed-max grid anchored to a `1120px` desktop boundary, providing comfortable margins on widescreen viewports while avoiding over-stretched content.

- **Desktop (>= 1024px):** 12-column layout, `gutter: 1.5rem`, container padding `margin: 2rem`, maximum width `1120px`. Generous vertical rhythm (`space-2xl` between sections) frames dense project modules.
- **Tablet (768px - 1023px):** 8-column layout, `gutter: 1.25rem`, outer margins `1.5rem`. Secondary sidebars collapse into sticky tab bars or stacked modules.
- **Mobile (< 768px):** 4-column layout, `gutter-mobile: 1rem`, `margin-mobile: 1.25rem`. Complex project metrics convert to swipeable overflow horizontal lists or vertical item stacks.

## Elevation & Depth

Visual hierarchy is achieved through perimeter contrast and subtle surface tone rather than dramatic shadows:

- **Border Hierarchy:** Primary cards use crisp `1px solid #EAEAEA`. Focused or active elements shift boundary tone to `#7456D8`.
- **Soft Ambient Offset:** For hovering surfaces and popovers, use an ultra-subtle ambient shadow: `0 1px 3px rgba(0, 0, 0, 0.04), 0 8px 24px -4px rgba(0, 0, 0, 0.03)`. Heavy diffuse black drops or multi-colored glass blurs are strictly avoided.
- **Surface Nesting:** Base page canvas sits on `#FFFFFF` or `#F8F8FC`. Code snippets and telemetry widgets render within inset background layers of `#F8F8FC` framed by `1px solid #EAEAEA`.
- **Interactive Shift:** On hover, interactive cards do not move upward excessively (+0px to -1px max); instead, they transition their border color from `#EAEAEA` to `#D4D4D8`, backed by an instantaneous micro-tint.

## Shapes

The design system enforces a restrained, soft-cornered geometry (`roundedness: 1`):

- **Base Elements:** Buttons, text inputs, badges, and code chips utilize `0.25rem` (4px) corner radii for an engineered, precise feel.
- **Containers:** Project cards, modal dialogs, and code display panels use `rounded-lg` (`0.5rem` / 8px).
- **Large Panels:** Full-width hero showcase banners and preview frames utilize `rounded-xl` (`0.75rem` / 12px).
- **Full Pills:** Restricted entirely to status pills (e.g., "Available for hire", version indicators), retaining crisp vertical symmetry without making regular buttons feel toy-like.

## Components

### Buttons
- **Primary:** Solid `#7456D8` fill, white `#FFFFFF` text, `4px` radius, `0 1px 2px rgba(0,0,0,0.06)` shadow. On hover: `#6243C7`. Height: `36px` (`padding: 0 14px`), font: `13px` weight `500`.
- **Secondary / Outline:** Background `#FFFFFF`, border `1px solid #EAEAEA`, text `#171717`. On hover: background `#F8F8FC`, border `#D4D4D8`.
- **Ghost:** Transparent background, text `#737373`. On hover: `#171717` text, `#F8F8FC` background.

### Tech Tags & Micro-Badges
- **Status Badge:** Pill-shaped (`rounded-full`), height `20px`, padding `0 8px`. Live status uses `#F1EDFC` fill with `#7456D8` text and a pulsing 6px `#7456D8` dot.
- **Tech Stack Tag:** `4px` radius, height `22px`, padding `0 6px`. Background `#F8F8FC`, border `1px solid #EAEAEA`, monospaced text at `11px`, color `#737373`.

### Cards & Project Showcase
- **Canvas:** Background `#FFFFFF`, border `1px solid #EAEAEA`, radius `8px`, padding `24px`.
- **Interactive Card:** Border transitions to `#D4D4D8` on hover. Embedded screenshots or terminal previews are wrapped in `1px solid #EAEAEA` with subtle inner padding and overflow hidden.

### Lists & Activity Logs
- Clean row-based layout separated by hairline dividers (`border-bottom: 1px solid #EAEAEA`). 
- Columns align horizontally: Project Name / Commit / Role / Date. Row item hover triggers a background shift to `#F8F8FC`.

### Form Controls & Code Insets
- **Inputs:** `36px` height, background `#FFFFFF`, border `1px solid #EAEAEA`, font size `14px`. Focus state triggers border `1px solid #7456D8` and an outline ring of `2px solid #F1EDFC`.
- **Code Blocks:** `#F8F8FC` background, `1px solid #EAEAEA` border, `8px` radius. Integrated copy-to-clipboard button anchored in the top-right corner.