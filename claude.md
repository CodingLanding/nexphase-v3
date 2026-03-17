# CLAUDE.md — NextPhase Website

## Project Overview

The definitive website for NextPhase LLC — a data center infrastructure pre-development company that delivers shovel-ready, powered land for hyperscale, AI compute, and enterprise data center deployment across the United States.

This site must communicate two things simultaneously: **we build the physical foundation for the future of AI** and **we are the most capable, most connected, most reliable team to do it.** The audience operates at the top of the infrastructure capital stack. They've seen a hundred generic dark-mode tech sites. This one has to feel different — like the company itself: precise, forward-looking, and already several moves ahead.

**Primary Audience:**
- Hyperscale cloud & AI compute operators (Microsoft, Google, Meta, Amazon-scale)
- Infrastructure private equity & real estate capital (Blackstone, KKR, DigitalBridge-tier)
- Colocation & wholesale data center operators
- Site selectors and development partners

**Site Personality:** Quietly powerful. Not flashy — luminous. The confidence of a company that has already solved the hardest problems before the buyer even arrives.

---

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v3+
- **Animation:** Framer Motion v11+
- **Fonts:** Google Fonts — Outfit, Plus Jakarta Sans, JetBrains Mono
- **Package Manager:** npm

### Project Init

```bash
npx create-next-app@latest nextphase --yes
```

> `--yes` enables TypeScript, Tailwind, ESLint, App Router, Turbopack, and `@/*` alias.

### Dependencies

```bash
npm install framer-motion
```

### Font Setup — `app/layout.tsx`

```typescript
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
```

**Font Rationale:**
- **Outfit** (display/headings) — Geometric sans-serif with distinctive character at large sizes. Slightly wider than typical grotesks, with clean terminals and excellent weight range. Feels modern and architectural without being cold.
- **Plus Jakarta Sans** (body) — Subtly rounded terminals that make it feel warmer and more human than typical geometric fonts. Supremely readable at body sizes. The rounded softness counterbalances the precision of the design system.
- **JetBrains Mono** (data/technical) — For stats, metrics, labels, and technical data points. Establishes a "data layer" visual language across the site.

---

## Project Structure

```
nextphase/
├── app/
│   ├── layout.tsx              # Root layout — fonts, metadata, navbar, footer, transitions
│   ├── page.tsx                # Home
│   ├── approach/
│   │   └── page.tsx            # How the model works
│   ├── portfolio/
│   │   └── page.tsx            # Active sites & pipeline
│   ├── company/
│   │   └── page.tsx            # Team, thesis, capabilities
│   ├── connect/
│   │   └── page.tsx            # Contact + CTA
│   └── globals.css             # Global styles, CSS properties, keyframes
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── MobileNav.tsx
│   │   ├── Footer.tsx
│   │   └── PageTransition.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── SectionLabel.tsx
│   │   ├── GlowCard.tsx
│   │   ├── StatCounter.tsx
│   │   ├── ScrollReveal.tsx
│   │   ├── AnimatedLine.tsx
│   │   ├── ParticleField.tsx
│   │   ├── AuroraBackground.tsx
│   │   └── Modal.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── Metrics.tsx
│   │   ├── Pillars.tsx
│   │   ├── Process.tsx
│   │   ├── MarketSignal.tsx
│   │   └── HomeClose.tsx
│   ├── approach/
│   │   ├── ApproachHero.tsx
│   │   ├── PhaseBuilder.tsx
│   │   ├── Advantages.tsx
│   │   └── Standards.tsx
│   ├── portfolio/
│   │   ├── PortfolioHero.tsx
│   │   ├── SiteMap.tsx
│   │   ├── SiteGrid.tsx
│   │   └── PortfolioClose.tsx
│   ├── company/
│   │   ├── CompanyHero.tsx
│   │   ├── Origin.tsx
│   │   ├── Team.tsx
│   │   └── CapabilityCloud.tsx
│   ├── connect/
│   │   ├── ConnectHero.tsx
│   │   └── ConnectForm.tsx
│   └── modal/
│       └── SiteRequestModal.tsx
├── lib/
│   ├── motion.ts               # Animation variants, easing, scroll utilities
│   ├── data.ts                 # All site content, stats, site listings, team
│   ├── hooks.ts                # Custom hooks
│   └── utils.ts                # cn() helper, utilities
├── public/
│   └── (SVGs, favicons)
├── tailwind.config.ts
├── tsconfig.json
└── claude.md
```

---

## Art Direction

**Concept: "The Topology of Tomorrow"**

NextPhase operates where the physical earth meets the digital future — mapping terrain, securing power, and preparing land for the compute infrastructure that will run the next generation of AI. The visual language merges **topography** (contour lines, terrain, the physical landscape) with **network topology** (nodes, connections, data flowing through fiber). Where those two layers intersect is where NextPhase works.

**Mood:** Standing on high ground at night, looking out over a landscape of luminous connection points stretching to the horizon. You can see the network being built. It's vast, it's inevitable, and someone has already prepared the ground.

**Visual Principles:**

1. **Luminous restraint** — Dark environments where light has meaning. Every glow, every bright element earns its place. The site uses darkness as a canvas and light as information.

2. **Warm on cool** — The critical harmony: warm off-white text (#F0EBE3) on cool blue-black backgrounds. Not cold sterile white — warm, almost parchment-toned, like paper in candlelight. This creates an emotional warmth that counterbalances the technical subject matter and makes the site feel considered, not generated.

3. **The spectrum as signature** — A single coherent accent gradient flows from cyan through blue to soft violet. These are analogous colors — they naturally harmonize. Used in key moments (borders, progress indicators, decorative light), this spectrum looks like light refracting through glass or the aurora borealis. It's the visual metaphor for data moving through fiber.

4. **Spatial generosity** — Generous whitespace (darkspace). Sections breathe. Content doesn't crowd. The emptiness communicates confidence — NextPhase doesn't need to fill every pixel to make the case.

5. **Data as texture** — Topographic contour lines, network node patterns, and subtle grid structures appear as atmospheric texture throughout the site. Always at very low opacity. Always decorative, never competing with content. They create depth and context — you're always subtly aware that this company works with land and infrastructure.

**What makes this UNFORGETTABLE:**
The hero particle constellation — a field of luminous dots slowly drifting and connecting, like a living network topology map seen from orbit. And the holographic spectrum borders on cards — animated gradient borders that shift through cyan → blue → violet on hover, like the edge of a high-end security card.

---

## Color Palette

**Philosophy:** Harmony through spectrum. Every color is derived from a single cool-blue foundation, creating natural cohesion. The only deliberate warmth is in the text — warm off-white and soft grays that make content feel human against the technical environment.

Configure in `tailwind.config.ts` under `theme.extend.colors`:

```typescript
colors: {
  // --- Backgrounds (cool blue-black progression) ---
  void:       "#060A13",   // Deepest dark — page background
  abyss:      "#0B1221",   // Elevated surfaces, nav scroll state
  depths:     "#111B30",   // Cards, panels, elevated sections
  meridian:   "#1A2744",   // Borders, dividers, subtle lines
  drift:      "#2A3A5C",   // Hover borders, highlighted separators

  // --- Text (warm progression — the key to harmony) ---
  cloud:      "#7C899E",   // Muted text, disabled states
  silver:     "#A8B2C1",   // Secondary text, captions, labels
  pearl:      "#F0EBE3",   // Primary text — warm off-white, NOT pure white
  pure:       "#FFFFFF",   // Hero headlines ONLY — maximum emphasis

  // --- Accent spectrum (analogous: cyan → blue → violet) ---
  cyan: {
    DEFAULT:  "#22D3EE",   // Primary accent — CTAs, interactive elements, key highlights
    bright:   "#67E8F9",   // Hover state
    dim:      "rgba(34, 211, 238, 0.08)", // Subtle glow backgrounds
    glow:     "rgba(34, 211, 238, 0.15)", // Card hover glow, focus rings
  },
  blue: {
    DEFAULT:  "#60A5FA",   // Secondary accent — data viz, informational highlights
    dim:      "rgba(96, 165, 250, 0.08)", // Subtle backgrounds
  },
  violet: {
    DEFAULT:  "#A78BFA",   // Tertiary — decorative depth, gradient tails, atmospheric
    dim:      "rgba(167, 139, 250, 0.06)", // Very subtle background tinting
  },

  // --- Utility ---
  signal:     "#F87171",   // Error/validation states
}
```

**Usage Rules:**

| Color | Where to use | Where NOT to use |
|---|---|---|
| `void` | Page background. THE canvas. Everything sits on this. | Never for text or borders |
| `abyss` | Navbar scroll state, footer, section alternation | — |
| `depths` | Cards, panels, modal background, elevated sections | — |
| `meridian` | All borders and dividers. Always 1px. | Never for text |
| `drift` | Hover borders on cards, active separators | — |
| `pearl` | ALL body text, ALL headings on standard sections | Never for backgrounds |
| `pure` (#FFF) | Hero headlines ONLY. Maximum 1–2 uses per page. | Never for body text — use pearl |
| `silver` | Secondary text, subtitles, form labels, captions | — |
| `cloud` | Muted text, disabled states, placeholder text | — |
| `cyan` | Primary CTAs, links, interactive highlights, focus rings | Never as large background fills |
| `blue` | Data visualization, chart lines, informational tags | — |
| `violet` | Decorative gradient tails, background atmosphere, soft depth | Never for text or CTAs |

**The Spectrum Gradient:**
```css
background: linear-gradient(135deg, #22D3EE, #60A5FA, #A78BFA);
```
Used on: holographic card borders (on hover), the decorative line in the hero load sequence, progress indicators, modal top accent, and the nav active-link indicator. This gradient is the visual DNA of the site — use it at key moments, never casually.

---

## Typography

Configure in `tailwind.config.ts`:

```typescript
fontFamily: {
  display: ["var(--font-display)", "system-ui", "sans-serif"],
  body: ["var(--font-body)", "system-ui", "sans-serif"],
  mono: ["var(--font-mono)", "monospace"],
},
```

**Type Hierarchy:**

| Element | Classes | Font | Notes |
|---|---|---|---|
| H1 (Hero) | `font-display text-5xl md:text-7xl lg:text-[88px] font-bold tracking-[-0.035em] leading-[0.95]` | Outfit 700 | Mixed case. Warm white (`pure` for heroes, `pearl` elsewhere). |
| H2 (Section) | `font-display text-3xl md:text-4xl lg:text-[52px] font-semibold tracking-[-0.025em] leading-tight` | Outfit 600 | Mixed case. Always `pearl`. |
| H3 (Subsection) | `font-display text-2xl md:text-3xl lg:text-[36px] font-semibold tracking-[-0.02em] leading-snug` | Outfit 600 | |
| H4 (Card title) | `font-display text-xl md:text-2xl font-semibold tracking-[-0.01em]` | Outfit 600 | |
| Body Large | `font-body text-lg md:text-xl font-normal leading-relaxed` | Plus Jakarta 400 | 18–20px. `pearl` on dark. |
| Body | `font-body text-base font-normal leading-relaxed` | Plus Jakarta 400 | 16px. `pearl` on dark. |
| Caption | `font-body text-sm font-medium tracking-wide` | Plus Jakarta 500 | `silver` color. |
| Overline | `font-mono text-xs font-medium uppercase tracking-[0.08em]` | JetBrains Mono 500 | `cyan` color typically. Section labels. |
| Stat Number | `font-mono text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-none` | JetBrains Mono 700 | `cyan` or `pearl` depending on context. |
| Data Label | `font-mono text-[11px] font-medium uppercase tracking-[0.1em]` | JetBrains Mono 500 | `silver` color. Below stats. |

**Rules:**
- H1s are mixed case — editorial, not industrial. Feels narrative, not mechanical.
- Body text is ALWAYS `pearl` (#F0EBE3), never white. This warmth is non-negotiable.
- Overlines use `font-mono` + `cyan` color — they act as section "data tags" that ground the content in the technical world.
- Stat numbers always use `font-mono` — numbers belong in the data layer.
- Minimum body text size: 16px. Never smaller for readable content.

### Spacing System

- **Section padding:** `py-24 md:py-32 lg:py-40` — generous vertical rhythm
- **Container:** `max-w-7xl mx-auto px-6 md:px-8 lg:px-12`
- **Section heading to content:** `mb-16 md:mb-20`
- **Card padding:** `p-6 md:p-8`
- **Grid gap:** `gap-6 md:gap-8`
- **Between text blocks:** `space-y-6`

---

## Animation System

### Philosophy: "Fluid Intelligence"

Animations should feel like data flowing through infrastructure — smooth, continuous, purposeful. Nothing snaps, nothing bounces, nothing overshoots. Everything breathes and settles with the calm authority of a system operating exactly as designed.

### Global Easing

```typescript
// lib/motion.ts
export const EASE = [0.25, 0.8, 0.25, 1] as const;
```

A refined ease-out with a slight cushion on entry. Neither aggressive nor lazy — balanced, intentional, premium-feeling. Used for ALL primary animations.

```typescript
export const EASE_SLOW = [0.16, 0.9, 0.3, 1] as const; // For larger movements, hero reveals
export const EASE_SUBTLE = [0.4, 0, 0.2, 1] as const;  // For hover states, micro-interactions
```

### Shared Variants

```typescript
// lib/motion.ts
export const fadeUp = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6, ease: EASE },
};

export const stagger = {
  animate: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

export const staggerFast = {
  animate: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};
```

### Animation Techniques

**1. Scroll-Triggered Reveals**
Primary entrance pattern. Use Framer Motion `whileInView` with `viewport={{ once: true, amount: 0.15 }}`. Elements fade up (y: 32 → 0, opacity 0 → 1). Children stagger by 100ms.

```typescript
// ScrollReveal.tsx wraps any content
<motion.div
  initial={{ opacity: 0, y: 32 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.15 }}
  transition={{ duration: 0.7, ease: EASE, delay }}
>
  {children}
</motion.div>
```

**2. Scroll-Linked Progress (home page only)**
The hero-to-metrics transition and the process section use `useScroll()` + `useTransform()` for scroll-proportional animation. Stat numbers scrub from 0 to target as the metrics section enters viewport.

**3. Text Line Reveals (hero only)**
The hero headline splits into lines. Each line reveals from an `overflow: hidden` mask with `translateY: 110% → 0`, staggered by 150ms. Triggered on page mount (not scroll-linked — this fires immediately on load with a delay sequence).

**4. Particle Constellation (hero only)**
40–60 small dots (`<div>` elements) positioned with CSS. Each particle:
- Random position via CSS custom properties (set inline)
- Unique `@keyframes` drift animation (slow xy translation, 25–40s duration, infinite, alternate)
- Varying size (2–5px), opacity (0.15–0.5), and color (cyan/blue/violet at random)
- Pure CSS — NO JavaScript animation. Keeps it off the main thread.
- Connecting lines: 8–12 decorative `<div>` elements rotated and positioned between particle clusters, 1px wide, gradient background (cyan → transparent), very low opacity (0.05–0.1). Also CSS-animated with slow movement.

**5. Aurora Background (reusable component)**
Soft, slow-moving gradient blobs that create an atmospheric glow behind content. Pure CSS.
- 3–4 positioned `<div>` elements with large `border-radius: 50%`, heavy `blur(100px)`, and `mix-blend-mode: screen` (or `soft-light`)
- Colors: cyan-dim, blue-dim, violet-dim at varying opacities
- CSS `@keyframes` for slow position drift (30–50s cycles)
- Used on: hero (strongest), CTA sections (subtle), page heroes (very subtle)
- Accepts `intensity` prop: "strong" | "medium" | "subtle"

**6. Holographic Border (card signature effect)**
On hover, GlowCards get an animated gradient border that shifts through the spectrum.
```css
/* Applied via a pseudo-element or wrapper div */
background: linear-gradient(var(--holo-angle), #22D3EE, #60A5FA, #A78BFA, #22D3EE);
background-size: 300% 300%;
animation: holoShift 4s ease infinite;

@keyframes holoShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```
Implementation: The card has a 1px `border border-meridian` by default. On hover, a wrapping div with `p-[1px]` and the gradient background becomes visible, with the inner card covering it. Transition: opacity fade-in 300ms. This creates a holographic glowing border effect.

**7. Page Transitions**
`AnimatePresence mode="wait"` in root layout. Pages transition with:
- Exit: `opacity: 1 → 0`, duration 250ms
- Enter: `opacity: 0 → 1, y: 16 → 0`, duration 500ms, 100ms delay
- This creates a brief dissolve-and-settle effect.

**8. Hover States**
- **GlowCards:** Holographic border appears + `translateY: -3px` + subtle `shadow-lg shadow-cyan/5`
- **Buttons (primary):** `scale: 1.02` + background brightens (cyan → cyan-bright). Subtle glow shadow appears.
- **Buttons (secondary):** Border brightens (meridian → drift) + text color brightens (silver → pearl)
- **Nav links:** Spectrum gradient underline fades in beneath text (2px, left-to-right width animation)
- **All hover transitions:** 250–300ms, `EASE_SUBTLE`

**9. Hero Load Sequence (home page only)**
Choreographed reveal on initial mount:
1. 0ms: Screen is `void` black
2. 0–600ms: Thin horizontal line draws across the top of the viewport, spectrum gradient (cyan → blue → violet)
3. 300–800ms: Particle field fades in (opacity 0 → 0.4, staggered random)
4. 600–1200ms: H1 lines reveal from mask (staggered 150ms per line)
5. 1200–1600ms: Subtitle fades up
6. 1600–2000ms: CTAs fade up
7. 1400–1800ms: Navbar fades down from `y: -16`
8. 2000ms+: Scroll indicator pulses in

### Animation Hard Rules

- **NO spring physics.** Use custom cubic-bezier easing only.
- **NO parallax on content.** Only subtle parallax on decorative elements (particles, aurora blobs) if any.
- **All animations respect `prefers-reduced-motion`.** Fallback: elements appear immediately at final state, no transforms, minimal opacity transitions only. Particles static. Aurora blobs static.
- **Mobile performance:** Particle count halved (20–30). Aurora blobs simplified (2 instead of 4). Holographic borders disabled (static cyan border instead). Stagger intervals reduced.

---

## Page Architecture

### Site Map

```
/              → Home
/approach      → How the Model Works
/portfolio     → Active Sites & Pipeline
/company       → Team, Thesis, Capabilities
/connect       → Contact
```

---

### Global Components

**Navbar (`Navbar.tsx`):**
- Fixed, full width, `h-[72px]` desktop / `h-16` mobile
- Initially transparent (hero shows through)
- On scroll past 80px: `bg-abyss/80 backdrop-blur-xl border-b border-meridian/50` — frosted glass effect
- Left: "NEXTPHASE" wordmark — Outfit, bold, `pearl`. Clean, no color splits. The brand stands on its own.
- Center-right: Nav links (Home, Approach, Portfolio, Company, Connect) — `silver`, hover → `pearl` with spectrum underline
- Active page link: `pearl` text + 2px spectrum gradient underline (static, always visible)
- Far right: "Request Site Package" button — small, `cyan` text, `border border-cyan/30 hover:bg-cyan/10`, rounded-lg
- Mobile (`md` breakpoint): Hamburger icon, opens `MobileNav`
- **Z-index:** 50 to stay above all content

**MobileNav (`MobileNav.tsx`):**
- Full-screen overlay: `bg-void/95 backdrop-blur-2xl`
- Links stacked vertically, H3 scale (Outfit), `pearl` text
- Stagger entrance: each link 70ms apart, fadeUp
- Active link has `cyan` left border accent (3px)
- Close: X button or link tap
- `AnimatePresence` for enter/exit

**Footer (`Footer.tsx`):**
- Full-width `bg-void border-t border-meridian`
- Clean three-section row: wordmark | nav links | contact email
- Below: copyright + year in `cloud` text
- Very minimal. Not a destination. Just the floor.
- Padding: `py-12 md:py-16`

**CTA Band Component (reusable across pages):**
- Section with `AuroraBackground intensity="subtle"`
- H2 centered, Body subtitle below, 1–2 CTAs
- Pattern: appears above footer on Home, Approach, Portfolio, Company pages
- Does NOT appear on Connect (that page IS the CTA)

**PageTransition (`PageTransition.tsx`):**
- Wraps `{children}` in root layout inside `AnimatePresence mode="wait"`
- Uses `usePathname()` as key
- Enter/exit as defined in animation system

---

### Page 1: Home (`/`)

The home page is a 6-section narrative arc: attention → evidence → pain → pivot → solution → action.

#### Section 1 — Hero (`Hero.tsx`)
**Height:** 100vh, flex-center content, `overflow: hidden`
**Background:**
- `void` base
- `ParticleField` component: 50 CSS-animated dots scattered across the viewport. Colors: cyan (40%), blue (35%), violet (25%) at varying opacities. Slow drift animations.
- `AuroraBackground intensity="strong"`: 3–4 soft gradient blobs behind center content. Cyan and blue dominant.
- Subtle radial gradient overlay centered behind headline: `radial-gradient(ellipse at center, rgba(34, 211, 238, 0.04) 0%, transparent 60%)`

**Content:**
- Overline: `font-mono text-xs uppercase tracking-[0.08em] text-cyan mb-6` — "Infrastructure for What's Next"
- H1 (Outfit, 88px, `pure` white, mixed case):
  ```
  The ground beneath
  the future of AI.
  ```
  - Two lines. Split into `<span>` elements. Each reveals from `overflow: hidden` mask on load (see load sequence).
- Subtitle (Plus Jakarta, 20px, `silver`, max-w-2xl, centered):
  "NextPhase delivers entitled, power-committed, shovel-ready land for hyperscale data center deployment — solving the hardest bottleneck in the AI infrastructure buildout."
- Two CTAs (centered, `gap-4`, flex row):
  - Primary: `Button variant="primary"` — "Explore the Portfolio" → /portfolio
  - Secondary: `Button variant="secondary"` — "Request Site Package" → opens modal
- Scroll indicator (bottom center): Small animated arrow/chevron in `cyan`, pulsing gently (`opacity: 0.4 → 0.8` loop, 2s)

#### Section 2 — Metrics (`Metrics.tsx`)
**Background:** `abyss` (subtle step up from void, creates depth)
**Content:**
- 4 key metrics in a responsive row (4-col desktop, 2×2 tablet, stacked mobile)
- Each metric:
  - Number: `StatCounter` — JetBrains Mono, `text-6xl font-bold`, `cyan` color. Animates from 0 to target value on scroll-into-view (duration 1.8s, ease-out). Supports suffix ("+", "MW", etc.)
  - Label: `font-mono text-[11px] uppercase tracking-[0.1em] text-silver mt-2` — "MW in Development", "Active Sites", "Acres Controlled", "U.S. States"
- Dividers: Thin vertical lines between metrics on desktop (`w-px h-16 bg-meridian`)
- Subtle entrance: entire bar fades up as one unit, then counters trigger individually with 200ms stagger.

**Values (placeholders):**
- `500+` MW in Development
- `12` Active Sites
- `5,000+` Acres Controlled
- `6` U.S. States

#### Section 3 — Pillars (`Pillars.tsx`)
**The "What We Deliver" section.**
**Content:**
- Overline: mono, cyan — "What We Deliver"
- H2: "Three pillars, one outcome: deployment-ready infrastructure."
- 3 GlowCards in a row (stacks mobile):
  - Each card: `bg-depths border border-meridian rounded-2xl p-8 md:p-10`
  - Top: Animated line icon (simple geometric SVG, drawn with pathLength animation on scroll-into-view). `cyan` stroke, `strokeWidth: 1.5`. Each icon is unique:
    - **Energy:** A power transmission tower / lightning bolt abstraction
    - **Data:** A network node cluster (3 dots connected by lines)
    - **Development:** Layered rectangles / building foundation abstraction
  - Icon container: `h-16 w-16 mb-6` — icons are ~40px within this space
  - H4 title (Outfit 600, `pearl`): "Energy" / "Data" / "Development"
  - Body (Plus Jakarta, `silver`, leading-relaxed): 3–4 sentences describing the pillar
  - Link: `text-cyan text-sm font-medium hover:text-cyan-bright` — "Learn more →" linking to /approach
  - **Hover:** Holographic spectrum border appears (see animation system). Card lifts `translateY: -3px`. Faint `shadow-lg shadow-cyan/5`.
- Cards stagger entrance: 120ms apart

#### Section 4 — Process (`Process.tsx`)
**Condensed version of the 4-phase model (full detail lives on /approach).**
**Content:**
- Overline: mono, cyan — "How It Works"
- H2: "From market identification to buyer delivery."
- 4-step horizontal flow (vertical on mobile):
  - Each step is a node on a horizontal connecting line
  - **Connecting line:** `AnimatedLine` component — thin line (2px) that draws left-to-right with spectrum gradient fill on scroll-into-view. `pathLength: 0 → 1` animation.
  - Each node: circle (12px) on the line, fills `cyan` when step is "reached" (sequenced by stagger)
  - Below each node:
    - Step number: `font-mono text-sm text-cyan` — "01", "02", "03", "04"
    - H4: "Identify" / "Control" / "Develop" / "Deliver"
    - Body (silver, 2 sentences max): Brief description
  - Steps stagger in 200ms apart, timed after the connecting line draws
- **Mobile:** Vertical layout. Connecting line runs top-to-bottom. Nodes stack vertically with content to the right.

#### Section 5 — Market Signal (`MarketSignal.tsx`)
**The "why now" section — data-driven urgency.**
**Background:** `depths` (elevated) with very subtle aurora (violet/blue dim)
**Content:**
- Overline: mono, cyan — "The Opportunity"
- H2: "The AI infrastructure deficit is measured in gigawatts."
- Two-column layout (stacks mobile):
  - **Left column:** Narrative text. 2–3 paragraphs about the demand surge, power scarcity, secondary market migration. Plus Jakarta, `pearl`, body-large. Key phrases can be highlighted in `cyan` as inline accents (sparingly — max 2–3 per paragraph).
  - **Right column:** Data callout stack. 3 large stat blocks stacked vertically:
    - "35 GW" — Projected U.S. data center power demand by 2030 (`cyan`)
    - "3–5 yr" — Average utility interconnection queue (`blue`)
    - "60%+" — Hyperscale deployments delayed by power (`pearl`)
    - Each: mono stat number (large) + data label below + thin `meridian` divider
- ScrollReveal entrance: left column first, right column 200ms later

#### Section 6 — Home Close (`HomeClose.tsx`)
**CTA band above footer.**
**Background:** `void` with `AuroraBackground intensity="medium"` (warmer — more blue/violet)
**Content:**
- H2 (centered, `pearl`): "Ready to move?"
- Subtitle (centered, `silver`): "Request our site documentation or start a conversation. We respond within one business day."
- Two CTAs: "Request Site Package" (primary, cyan) → modal. "Get in touch →" (secondary) → /connect.

---

### Page 2: Approach (`/approach`)

How the model works. The methodology deep-dive.

#### Section 1 — Hero (`ApproachHero.tsx`)
- 60–70vh. `AuroraBackground intensity="subtle"` behind content.
- Overline: "Our Approach"
- H1 (Outfit, ~72px): "The model that moves faster than the market."
- Subtitle (silver, body-large): "A capital-light, relationship-driven operating model designed to compress the pre-development lifecycle and deliver de-risked infrastructure."

#### Section 2 — Phase Builder (`PhaseBuilder.tsx`)
**The 4-phase model in full detail. This is the centerpiece of this page.**
- Overline: "The Process"
- H2: "Four phases. Every risk mitigated."
- Layout: Vertical timeline. Left side: connecting vertical line with gradient fill (spectrum) that draws on scroll via `AnimatedLine`. Right side: phase content.
- The line is ~200vh tall (the section is tall to give scroll room).
- **Phase 1 — Identify:**
  - Circle marker on line (fills `cyan` on scroll)
  - H3: "Market Identification"
  - Body: Target power-rich markets with utility availability, municipal receptivity, and favorable economics. Evaluate generation mix, transmission capacity, interconnection timelines, rate stability, and community sentiment.
  - Data tag (mono, `cyan`): "Power-first site selection"
- **Phase 2 — Control:**
  - H3: "Site Control & Due Diligence"
  - Body: Secure parcels through MOUs and LOIs — capital-light structure with entitlement conditions precedent to closing. Run structured diligence across every dimension: power, zoning, environmental, fiber, water, geotech, labor, incentives.
  - Data tag: "Minimal at-risk capital exposure"
- **Phase 3 — Develop:**
  - H3: "Entitlement & Power Procurement"
  - Body: Execute parallel workstreams — utility capacity commitments, zoning applications, Phase 1 ESAs, ALTA surveys, water purchase agreements, fiber assessments, economic incentive packages. Compress the timeline.
  - Data tag: "All major risks mitigated"
- **Phase 4 — Deliver:**
  - H3: "Buyer Delivery"
  - Body: Turnkey, fully de-risked land positions. Power committed, zoning confirmed, environmental cleared, incentives assembled, county on board. The buyer's remaining task is vertical construction.
  - Data tag: "Product, not prospect"
- **Scroll behavior:** As user scrolls, the gradient line extends downward. Each phase circle fills when the line reaches it. Phase content fades in when active. Prior phases remain visible but dim slightly (opacity 0.5).
- **Mobile:** Simplified vertical cards, no animated line. Each phase is a GlowCard with scroll-triggered entrance.

#### Section 3 — Advantages (`Advantages.tsx`)
- Overline: "Why NextPhase"
- H2: "The advantages that compound."
- 3 blocks in a vertical stack with generous spacing:
  - Each block: H3 + body paragraph + a mono callout stat/phrase
  - **Power-First Site Selection:** "In a market where power is the scarcest resource, we lead with power." + "Every site anchored by utility capacity"
  - **Direct Municipal Relationships:** "We invest in relationships before we invest in land." + "Proprietary deal flow from county-level trust"
  - **Capital-Light Execution:** "Full pre-development lifecycle. Minimal balance sheet exposure." + "MOU/LOI control structure"
- Each block has a thin left border in `cyan` (3px) that appears on scroll
- ScrollReveal stagger

#### Section 4 — Standards (`Standards.tsx`)
- Overline: "Delivery Standards"
- H2: "What buyers receive."
- 6-item grid (3×2 desktop, 2×3 tablet, stack mobile). Each item: GlowCard with:
  - Small icon (cyan line, 24px)
  - H4 title
  - 2 sentences of description in `silver`
- **Items:** Power, Zoning & Entitlements, Fiber Connectivity, Water & Cooling, Environmental & Survey, Incentives
- Cards stagger entrance

#### Section 5 — CTA Band (reuse pattern)
"See where we're building." → /portfolio + modal trigger

---

### Page 3: Portfolio (`/portfolio`)

Active sites and pipeline.

#### Section 1 — Hero (`PortfolioHero.tsx`)
- 50–60vh. Subtle aurora.
- Overline: "Portfolio"
- H1: "Active sites and pipeline."
- Subtitle: "Powered, entitled, and advancing across strategic U.S. markets."

#### Section 2 — Map (`SiteMap.tsx`)
- Custom SVG U.S. map. Dark styled:
  - State fills: `depths` (#111B30)
  - State borders: `meridian` (#1A2744)
  - Overall map sits on `void` background
- Site markers: Small circles (8px) in `cyan` with CSS pulse animation (`box-shadow: 0 0 0 0 rgba(34, 211, 238, 0.4)` expanding and fading)
- **Hover on marker:** Tooltip appears (GlowCard-styled small panel): site name, MW, acreage, status. Positioned above/below marker with a thin line connecting.
- **Click on marker:** Smooth scrolls to corresponding site card in grid below.
- Map container: `max-w-5xl mx-auto`, horizontally centered. Padding around map for breathing room.
- Mobile: Map is scrollable/pinch-zoomable within a constrained container.

#### Section 3 — Site Grid (`SiteGrid.tsx`)
- Grid of site cards below map (2-col desktop, 1-col mobile)
- Each card: `GlowCard` (`bg-depths border border-meridian rounded-2xl p-8`)
  - Top: Faint topographic line pattern as SVG texture (unique per card, very low opacity ~0.03)
  - H3 (pearl): Site region/name
  - Metrics row: `flex gap-6`
    - MW capacity: mono number in `cyan` + data label
    - Acreage: mono number in `blue` + data label
  - Status badge:
    - Active: `bg-cyan/10 text-cyan border border-cyan/20 rounded-full px-3 py-1 text-xs font-mono uppercase tracking-wide`
    - Pipeline: `bg-meridian text-silver rounded-full px-3 py-1 text-xs font-mono uppercase tracking-wide`
  - Feature tags: Row of small pills — `bg-abyss border border-meridian rounded-md px-2.5 py-1 text-xs text-silver`
  - CTA: "Request Details →" in `cyan`, triggers modal with site context
- Cards ScrollReveal with stagger

#### Section 4 — CTA Band
"Want the full picture?" + "Request Site Package" (primary) + "Start a conversation →" (secondary → /connect)

---

### Page 4: Company (`/company`)

Team, thesis, capabilities.

#### Section 1 — Hero (`CompanyHero.tsx`)
- 50–60vh.
- Overline: "Company"
- H1: "Built to deliver what the market can't find."
- Subtitle: "Deep infrastructure experience. Direct municipal access. A model designed for this moment."

#### Section 2 — Origin (`Origin.tsx`)
- Overline: "The Thesis"
- H2: "The bottleneck isn't capital. It's readiness."
- Two-column layout (stacks mobile):
  - Left: 2–3 paragraphs of narrative text about why NextPhase was founded. The biggest constraint isn't demand or capital — it's sites that are actually ready. Power, zoning, fiber, water, environmental clearance, county support. That alignment is what NextPhase engineers.
  - Right: A large decorative element — either an abstract SVG composition of topographic contour lines (thin lines, spectrum gradient strokes at ~10% opacity, layered) or a minimal geometric illustration suggesting terrain/topology.
- ScrollReveal

#### Section 3 — Team (`Team.tsx`)
- Overline: "Leadership"
- H2: "The team behind the ground."
- Three cards in a row (stack mobile). GlowCard styling:
  - Name (H3, pearl): "Jared Huckaby"
  - Title (caption, `cyan`): "Founder, Managing Partner"
  - Statement (body, silver, italic): One positioning sentence, not a bio.
    - Jared: *"Strategic direction, market expansion, and the capital partnerships that make sites into deployments."*
    - Charles: *"Site origination, county and municipal relationships, and the utility negotiations that secure power."*
    - Tony: *"Deal structuring, partner engagement, and operational execution across the active portfolio."*
  - No photos. The company speaks through work, not headshots. If photos are added later, they should be desaturated, editorial-style.
- Cards stagger entrance

#### Section 4 — Capability Cloud (`CapabilityCloud.tsx`)
- Overline: "Capabilities"
- H2: "Full-spectrum pre-development."
- Grid of capability tags. Each tag: `inline-flex items-center gap-2 bg-depths border border-meridian rounded-lg px-4 py-2.5 text-sm text-silver`
  - Small `cyan` dot (6px circle) before text
  - Hover: border → `drift`, text → `pearl`
- Tags arranged in a flowing grid (flexbox wrap) — NOT rigid columns. They flow naturally, creating an organic cloud shape.
- 12 capabilities from the company context.
- ScrollReveal on the whole section

#### Section 5 — CTA Band
"Let's build something." → /connect + modal trigger

---

### Page 5: Connect (`/connect`)

#### Section 1 — Hero (`ConnectHero.tsx`)
- 40–50vh. `AuroraBackground intensity="medium"` — warmest page (more blue/violet presence).
- Overline: "Connect"
- H1: "Let's talk infrastructure."
- Subtitle: "Whether you're deploying capital, selecting sites, or exploring a partnership."

#### Section 2 — Form + Info (`ConnectForm.tsx`)
- Two-column layout (stacks mobile):
- **Left: Contact form**
  - Input styling: `w-full bg-depths border border-meridian rounded-xl px-4 py-3.5 text-pearl placeholder:text-cloud font-body focus:border-cyan focus:ring-1 focus:ring-cyan/20 outline-none transition-all duration-200`
  - Labels: `font-body text-sm font-medium text-silver mb-2 block`
  - Select styling: Same as input + custom chevron
  - Fields:
    1. Full Name (text, required)
    2. Organization (text, required)
    3. Email (email, required)
    4. Role (select: Site Selector, Operator, Developer, Investor / Capital Partner, Broker, Other)
    5. Message (textarea, optional, 4 rows)
  - Submit: Full-width primary button "Send Message"
- **Right: Contact info + quick links**
  - Section: "Direct Contact"
    - Email address (mono, `cyan`, hover underline)
  - Section: "Looking for site documentation?"
    - Body text (silver) + "Request Site Package →" link (`cyan`) → opens modal
  - Section: "Response Time"
    - "We respond within one business day." (silver)
- **No CTA band on this page.** The form IS the call to action. Straight to footer.

---

## Modal: Request Site Package

**Component:** `SiteRequestModal.tsx`
**Trigger:** "Request Site Package" buttons (navbar, CTAs, portfolio cards)

**Structure:**
- **Backdrop:** `fixed inset-0 bg-void/90 backdrop-blur-2xl z-[60]`
- **Panel:** `max-w-lg w-full mx-auto bg-depths border border-meridian rounded-2xl`
- **Top accent:** 2px spectrum gradient line across top of panel
- **Padding:** `p-8 md:p-10`
- **Close:** Top-right, X icon, `text-cloud hover:text-pearl hover:rotate-90 transition-all duration-300`

**Header:**
- H3 (Outfit 600, pearl): "Request Site Package"
- Subtitle (Plus Jakarta, silver): "Tell us what you're looking for and we'll share relevant site documentation and availability."

**Form Fields:**
Base input: `w-full bg-abyss border border-meridian rounded-xl px-4 py-3.5 text-pearl placeholder:text-cloud font-body focus:border-cyan focus:ring-1 focus:ring-cyan/20 outline-none transition-all duration-200`

1. **Full Name** — text, required
2. **Company / Organization** — text, required
3. **Email** — email, required
4. **Role** — select (Site Selector, Developer, Operator, Investor / Capital Partner, Broker, Other)
5. **Power Requirement** — select (Under 10 MW, 10–50 MW, 50–100 MW, 100+ MW, Not Sure)
6. **Target Region** — text, optional
7. **Notes** — textarea, optional, 3 rows

**Submit:** `w-full bg-cyan hover:bg-cyan-bright text-void font-display font-semibold py-3.5 rounded-xl transition-colors duration-200` — "Submit Request"

**Success State:**
- Form slides out (`opacity: 0, x: -20`, 250ms)
- Confirmation slides in (`opacity: 0 → 1, x: 20 → 0`, 400ms):
  - Animated SVG checkmark: `cyan` circle draws (`pathLength 0→1`, 400ms) → checkmark path draws (300ms)
  - H4: "Request received."
  - Body (silver): "We'll be in touch within one business day with relevant portfolio documentation."
  - Link: "Explore the portfolio →" (cyan) → closes modal + navigates to /portfolio

**Animations:**
```typescript
const backdrop = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.35 },
};

const panel = {
  initial: { opacity: 0, y: 32, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 24, scale: 0.98 },
  transition: { duration: 0.45, ease: [0.25, 0.8, 0.25, 1] },
};
```

**Behavior:**
- `AnimatePresence mode="wait"`
- Body scroll lock
- Focus trap
- Close: backdrop click, Escape, X button
- Mobile: full-screen (`inset-0 rounded-none`, scrollable)
- Validation: required fields show `border-signal` on submit if empty, shake animation on button

---

## Responsive Strategy

Tailwind defaults: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536.
Mobile-first.

**Key behaviors:**
- Navbar hamburger at `md`
- All grids → single column on mobile
- Stats: 4-col → 2×2 at `md` → stacked at `sm`
- Hero H1: `text-5xl` → `text-7xl` (md) → `text-[88px]` (lg)
- Process: horizontal → vertical at `md`
- Map: scrollable/zoomable on touch
- Modal: full-screen on mobile
- Particles: halved count on mobile (`md` breakpoint via CSS `display: none` on half)
- Aurora: simplified (2 blobs) on mobile
- Holographic borders: simplified to static `border-cyan/20` on mobile
- Section padding: `py-16` base → `py-24` md → `py-32` lg → `py-40` xl

---

## Accessibility

- Semantic HTML throughout: `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Skip-to-content link (visually hidden, visible on focus)
- Modal: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, focus trap
- Particles and aurora: `aria-hidden="true"`, `pointer-events: none`
- SVG icons: `aria-hidden="true"` (decorative) or `role="img" aria-label` (meaningful)
- Focus rings: `ring-2 ring-cyan/50 ring-offset-2 ring-offset-void` — visible, on-brand
- Color contrast: pearl on void ≈ 14:1 ✓, silver on void ≈ 7.5:1 ✓, cyan on void ≈ 8:1 ✓
- `prefers-reduced-motion`: all animations disabled, elements at final state, particles hidden, aurora static
- Form inputs: visible labels, proper `htmlFor`, validation messages with `role="alert"`
- Map: has `role="img"` with `aria-label` describing the map content, tooltips accessible via keyboard

---

## Build Phases

### Phase 1 — Project Setup
1. `npx create-next-app@latest nextphase --yes`
2. `cd nextphase && npm install framer-motion`
3. Configure `tailwind.config.ts` — full color system (void, abyss, depths, meridian, drift, cloud, silver, pearl, cyan, blue, violet, signal), font families (display, body, mono)
4. Set up fonts in `app/layout.tsx` — Outfit, Plus Jakarta Sans, JetBrains Mono
5. Write `app/globals.css` — CSS custom properties, base resets, `@keyframes` for: particle drift (multiple variants), aurora blob movement, holographic border shift, pulse animation for map markers
6. Create full directory structure (see project structure above)
7. Create `lib/motion.ts` — `EASE`, `EASE_SLOW`, `EASE_SUBTLE`, `fadeUp`, `fadeIn`, `stagger`, `staggerFast`, modal variants
8. Create `lib/hooks.ts` — `useScrollReveal()` (returns ref + inView boolean), `useCountUp()` (scroll-triggered counter)
9. Create `lib/data.ts` — all content: stat values, site listings (5–6 placeholder sites), team data, capabilities list, pillar descriptions, process steps
10. Create `lib/utils.ts` — `cn()` helper (simple template literal classname joiner)

### Phase 2 — Layout Shell
11. Build `Navbar.tsx` — fixed, transparent → frosted glass on scroll, wordmark, nav links with spectrum underline active state, CTA, responsive
12. Build `MobileNav.tsx` — full-screen overlay, staggered link list, close button
13. Build `Footer.tsx` — minimal three-section row, copyright
14. Build `PageTransition.tsx` — AnimatePresence wrapper keyed to pathname
15. Wire `app/layout.tsx` — fonts on `<html>`, metadata, navbar, footer, transition wrapper

### Phase 3 — Shared UI Components
16. Build `Button.tsx` — variants: primary (cyan bg, void text), secondary (meridian border, silver text → pearl on hover), ghost (no border, silver → pearl). All with scale hover. Primary has subtle glow shadow on hover.
17. Build `SectionLabel.tsx` — the overline pattern: mono, xs, uppercase, wide tracking, cyan. Accepts text prop.
18. Build `GlowCard.tsx` — `bg-depths border border-meridian rounded-2xl` base. On hover: holographic spectrum border (gradient div wrapper with `p-[1px]`, inner card covers it, gradient fades in on hover). Hover lift + shadow. Accepts `children`, `className`, `hoverEffect` (boolean to disable holo on mobile).
19. Build `StatCounter.tsx` — scroll-triggered count-up. Uses `whileInView` + `useMotionValue` + `animate()`. Displays in mono font. Accepts `target`, `prefix`, `suffix`, `color`, `duration`.
20. Build `ScrollReveal.tsx` — motion.div with `whileInView` fadeUp. Accepts `delay`, `duration`, `children`, `className`.
21. Build `AnimatedLine.tsx` — SVG line (horizontal or vertical) with spectrum gradient. `pathLength` animates 0→1 on `whileInView`. Accepts `orientation`, `length`, `className`.
22. Build `ParticleField.tsx` — Pure CSS particle constellation. Renders 50 small `<div>` dots with random positions (inline CSS vars), random drift keyframe assignments, random sizes/opacities. 8–12 faint connecting line divs. All `pointer-events: none`, `aria-hidden`. Accepts `count` prop (halve on mobile).
23. Build `AuroraBackground.tsx` — Pure CSS gradient blobs. 3–4 positioned divs with heavy blur and `mix-blend-mode`. CSS keyframe movement. Accepts `intensity` prop controlling opacity/blur/count. `pointer-events: none`, `aria-hidden`.
24. Build `Modal.tsx` — Generic: backdrop, panel with spectrum top accent, AnimatePresence, focus trap, scroll lock, Escape/backdrop/X close
25. Build `SiteRequestModal.tsx` — Full form inside Modal. 7 fields, validation, animated SVG checkmark success state.

### Phase 4 — Home Page
26. Build `Hero.tsx` — 100vh, ParticleField + AuroraBackground + text reveal sequence + CTAs + scroll indicator. Implement the full load choreography (gradient line → particles → H1 lines → subtitle → CTAs → navbar).
27. Build `Metrics.tsx` — 4-col stat bar with StatCounters, dividers, responsive
28. Build `Pillars.tsx` — 3 GlowCards with animated SVG icons (pathLength draw on view), titles, descriptions, links
29. Build `Process.tsx` — 4-step horizontal flow with AnimatedLine connector, step nodes, staggered content reveal. Vertical layout on mobile.
30. Build `MarketSignal.tsx` — Two-column narrative + data callout stack. ScrollReveal.
31. Build `HomeClose.tsx` — CTA band with AuroraBackground, H2, subtitle, dual CTAs
32. Assemble in `app/page.tsx`

### Phase 5 — Secondary Pages
33. Build Approach — hero, PhaseBuilder (vertical timeline with AnimatedLine gradient connector, scroll-driven phase activation), Advantages (left-border blocks), Standards (6 GlowCards) → `app/approach/page.tsx`
34. Build Portfolio — hero, SVG US map (SiteMap) with pulse markers + hover tooltips, SiteGrid with GlowCards + status badges + feature pills → `app/portfolio/page.tsx`
35. Build Company — hero, Origin (two-col narrative + decorative SVG), Team (3 GlowCards editorial), CapabilityCloud (flowing tag grid) → `app/company/page.tsx`
36. Build Connect — hero (warm aurora), two-col form + info → `app/connect/page.tsx`

### Phase 6 — Animation Polish
37. Fine-tune hero load sequence timing (test on fresh load, ensure choreography feels intentional)
38. Calibrate scroll-triggered reveal thresholds across all pages
39. Polish holographic border effect: gradient angle, shift speed, opacity transition, mobile fallback
40. Tune ParticleField: density, drift speed, color distribution, opacity range. Ensure no particles overlap content.
41. Tune AuroraBackground per page: color mix, blob sizes, blur radius, movement speed
42. Refine hover micro-interactions: button glow, card lift, nav underlines
43. Polish page transitions: timing, prevent layout flash
44. StatCounter: verify count-up feel (should be smooth, not choppy), tune duration and easing
45. AnimatedLine: verify path drawing feel on scroll, tune input ranges
46. SVG icon draw animations: verify timing, stroke dasharray, pathLength behavior
47. Implement `prefers-reduced-motion` across every animated component

### Phase 7 — QA & Polish
48. Responsive testing: 640, 768, 1024, 1280, 1536 breakpoints
49. Mobile performance: verify particle count reduction, aurora simplification, holo border disable
50. Keyboard navigation: full tab-through audit, focus ring visibility, skip link
51. Screen reader: semantic structure, aria labels, form accessibility
52. Lighthouse: target 90+ Performance, 95+ Accessibility, 90+ Best Practices, 95+ SEO
53. Meta tags, Open Graph (hero headline as OG image), favicon (small "N" in Outfit bold on void bg), sitemap.xml
54. Final visual audit: spacing rhythm, color consistency, typography hierarchy, animation cohesion
55. Cross-browser: Chrome, Safari, Firefox, Edge. Verify backdrop-blur, mix-blend-mode, gradient rendering.

---

## Content Reference

### Tagline
"Infrastructure for What's Next"

### Hero
H1: "The ground beneath the future of AI."
Subtitle: "NextPhase delivers entitled, power-committed, shovel-ready land for hyperscale data center deployment — solving the hardest bottleneck in the AI infrastructure buildout."

### Metrics
- `500+` MW in Development
- `12` Active Sites
- `5,000+` Acres Controlled
- `6` U.S. States

### Three Pillars
1. **Energy** — Scalable power solutions: committed MW capacity through EMCs, IOUs, municipal authorities, and independent producers. Contractual ramp-up schedules for phased campus buildout. Grid-tied and on-site generation options including natural gas, solar, and BESS.
2. **Data** — Large-scale sites evaluated against hyperscale and AI compute criteria: power density, fiber connectivity, cooling infrastructure, environmental clearance, and zoning certainty. Institutional-grade diligence standards.
3. **Development** — Full pre-development lifecycle from land origination to buyer delivery. Municipal engagement, utility negotiation, zoning and entitlement, environmental assessment, survey work, and incentive package assembly.

### Process (4 Steps)
1. **Identify** — Target power-rich markets with utility availability, municipal receptivity, and favorable economics.
2. **Control** — Secure sites via MOUs/LOIs. Capital-light structure. Full diligence: power, zoning, environmental, fiber, water, geotech.
3. **Develop** — Parallel workstreams: utility commitments, zoning approvals, Phase 1 ESAs, water agreements, fiber assessments, incentive packages.
4. **Deliver** — Turnkey, de-risked positions. Power committed, zoning confirmed, environmental cleared, incentives assembled.

### Market Signal Stats
- `35 GW` — Projected U.S. data center power demand by 2030
- `3–5 yr` — Average utility interconnection queue in established markets
- `60%+` — Hyperscale deployments delayed by power availability

### Advantages
- **Power-First Site Selection** — Evaluate markets on utility capacity first, assemble everything else around that anchor.
- **Direct Municipal Relationships** — Proprietary deal flow from years of county commissioner, economic development, and community leader relationships.
- **Capital-Light, Full-Spectrum Execution** — MOU/LOI site control. Full pre-dev lifecycle in-house. Minimal at-risk exposure.

### Delivery Standards
1. **Power** — Committed MW with ramp-up schedules. Grid-tied + on-site generation.
2. **Zoning & Entitlements** — SUPs, CUPs, by-right zoning. County confirmation letters.
3. **Fiber Connectivity** — Lit/dark fiber. Carrier diversity.
4. **Water & Cooling** — Municipal water purchase agreements.
5. **Environmental & Survey** — Phase 1 ESA (ASTM E1527-21), ALTA/NSPS, wetland/floodplain/geotech.
6. **Incentives** — PILOT, tax abatement, sales tax exemptions, capital/job credits.

### Site Listings (placeholders)
```typescript
export const sites = [
  { id: "se-a", name: "Southeast Campus A", region: "Georgia", mw: "200+", acreage: "500+", status: "active", features: ["Grid + On-Site Power", "Zoning Confirmed", "Fiber On-Site", "PILOT Negotiated"] },
  { id: "se-b", name: "Southeast Campus B", region: "Georgia", mw: "150+", acreage: "350+", status: "active", features: ["Utility Committed", "SUP Approved", "Dark Fiber Adjacent", "Tax Abatement"] },
  { id: "sw-a", name: "Southwest Site Alpha", region: "Texas", mw: "300+", acreage: "600+", status: "active", features: ["Dual Feed Available", "By-Right Zoning", "Carrier Diverse", "Incentive Package"] },
  { id: "mw-a", name: "Midwest Campus", region: "Indiana", mw: "100+", acreage: "250+", status: "pipeline", features: ["Municipal Power", "Entitlement In Progress", "Fiber Route Identified", "PILOT In Discussion"] },
  { id: "se-c", name: "Carolinas Site", region: "North Carolina", mw: "175+", acreage: "400+", status: "pipeline", features: ["EMC Partnership", "Zoning Application Filed", "Water Agreement Drafted", "State Credits Available"] },
  { id: "mw-b", name: "Plains Development", region: "Oklahoma", mw: "250+", acreage: "800+", status: "pipeline", features: ["Low-Cost Power", "Large Contiguous Acreage", "Municipal Support", "Emerging Market"] },
];
```

### Team
- **Jared Huckaby** — Founder, Managing Partner. *"Strategic direction, market expansion, and the capital partnerships that make sites into deployments."*
- **Charles Clement** — Founder, Managing Partner. *"Site origination, county and municipal relationships, and the utility negotiations that secure power."*
- **Tony Locey** — Partner. *"Deal structuring, partner engagement, and operational execution across the active portfolio."*

### Capabilities (12 items)
Land origination & site assembly · Municipal & county engagement · Utility negotiation & power procurement · Zoning, entitlement & permitting · Environmental due diligence · ALTA/NSPS surveying · Fiber connectivity assessment · Water supply procurement · Economic incentive assembly · Buyer identification & transactions · Pre-development lifecycle management · Site marketing & memoranda

---

## Key Implementation Notes

- **No `localStorage` or `sessionStorage`.**
- **No external API calls.** Forms are UI-only with console.log + success state.
- **All data hardcoded** in `lib/data.ts`.
- **ParticleField is pure CSS.** No canvas, no JS animation loops. Positioned divs with CSS keyframes. This is critical for performance — 50 JS-animated elements would tank FPS.
- **AuroraBackground is pure CSS.** Blurred divs with mix-blend-mode and @keyframes. NOT Framer Motion.
- **Holographic border uses CSS gradient + opacity transition.** The gradient div is always rendered but at `opacity: 0`. On hover, it transitions to `opacity: 1`. No JS paint.
- **SVG map is hand-coded.** Simplified U.S. state outlines. Not a mapping library. States as `<path>`, markers as `<circle>`.
- **SVG icons are hand-coded.** Simple geometric line art, 24–40px, using `<path>` elements. Animated via Framer Motion `pathLength`.
- **Wordmark:** "NEXTPHASE" in Outfit bold. All `pearl`. No color splits, no icon. Clean.
- **No photography.** The visual language is abstract: particles, aurora, topographic textures, data visualizations. The abstraction signals sophistication.
- **All decorative elements** (particles, aurora, topographic patterns, holographic borders) are `pointer-events: none` and `aria-hidden="true"`.
- **The warm off-white text (#F0EBE3 "pearl") is the secret weapon.** It's what makes the palette harmonious. Do NOT substitute pure white for body text. Only hero headlines use #FFFFFF.
