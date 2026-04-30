# Design Brief — Cafecito

## Purpose & Context
Warm, Instagram-aesthetic café brand landing site targeting Gen Z students, couples, and freelancers. Primary goal: increase physical footfall. Emotional vibe over technical features.

## Tone & Visual Direction
Premium yet cozy — vintage-modern café aesthetic. Light mode only (warm ambient lighting is brand identity). Editorial elegance paired with clean minimalism. Slightly playful, relatable Gen Z voice.

## Color Palette (OKLCH)

| Token | Role | Light |
|-------|------|-------|
| **Primary** | Brand warmth (café brown) | 0.42 0.08 42 (warm brown) |
| **Accent** | Highlights & CTAs (rust/terracotta) | 0.58 0.12 35 (warm rust) |
| **Secondary** | Soft cream accents | 0.88 0.04 65 (light cream) |
| **Background** | Page base (off-white) | 0.98 0.01 70 (ivory) |
| **Card** | Elevated surfaces | 0.97 0.01 70 (warm white) |
| **Foreground** | Body text | 0.25 0.02 50 (dark brown) |
| **Muted** | Secondary text/borders | 0.92 0.02 70 (soft beige) |
| **Border** | Light dividers | 0.94 0.01 70 (pale beige) |

## Typography

| Layer | Font | Weight | Usage |
|-------|------|--------|-------|
| Display | Fraunces (serif) | 400–900 | Hero, section headlines, brand moments |
| Body | DM Sans (sans-serif) | 400–700 | Body copy, descriptions, UI text |
| Mono | Geist Mono | 400 | Code/detail (if needed) |

Type scale: 12/14/16/18/20/24/28/32/40/48 px. Display: 48–72 px. Body: 14–16 px base.

## Shape & Elevation

| Zone | Treatment | Shadow |
|------|-----------|--------|
| **Hero** | Full-bleed, edge-to-edge. Warm gradient overlay. | None (ambient) |
| **Cards/Sections** | Soft border-radius 12px. Stacked with breathing room. | `shadow-warm` (0 6px 12px rgba(149, 92, 48, 0.18)) |
| **Buttons** | Border-radius 8px. Consistent padding. | Lifted on hover via `shadow-md` |
| **Gallery/Images** | Border-radius 12px. Warm shadow on hover. | Interactive elevation |

## Structural Zones

| Zone | Background | Border | Purpose |
|------|-----------|--------|---------|
| Header | `bg-background` (ivory) | `border-b border-border` | Navigation anchor |
| Hero | `bg-background` with image | None | Visual impact, tagline + CTA |
| Content Sections | `bg-background`, alternate `bg-secondary/20` | Subtle dividers | Editorial flow |
| Card Layers | `bg-card` | `border-border` | Menu items, testimonials, gallery |
| Footer | `bg-muted/10` | `border-t border-border` | Info + location |

## Component Patterns

- **Hero CTA**: `bg-accent text-accent-foreground px-6 py-3 rounded-md shadow-md hover:shadow-lg transition-smooth`
- **Section Headline**: `font-display text-4xl md:text-5xl text-foreground`
- **Body**: `font-body text-base md:text-lg text-foreground leading-relaxed`
- **Card**: `bg-card rounded-lg border border-border shadow-warm p-6 hover:shadow-lg transition-smooth`
- **Badge/Tag**: `bg-secondary text-secondary-foreground px-3 py-1 rounded-sm text-sm`

## Motion & Animation

- **Entrance**: Fade-in (0.6s ease-out) + slide-up (0.7s cubic-bezier) on scroll for sections
- **Hover**: Shadow lift + color shift on buttons/cards (0.3s transition-smooth)
- **Scroll**: Smooth scroll behavior (`scroll-smooth`) on body
- **Parallax**: Subtle (20–30px movement) on hero background image if possible

## Spacing & Rhythm

- Gap between sections: 60–80px (mobile: 40px)
- Card padding: 24px (mobile: 16px)
- Button padding: 12px 24px
- Heading + body gap: 16px
- Line-height: 1.6 (body), 1.2 (display)

## Differentiation & Signature Detail

**Warm-tinted shadows** instead of cool grey/black — brown-based shadows (`rgba(149, 92, 48, 0.18)`) reinforce cozy, café vibe. Subtle secondary background tints alternate sections for visual rhythm without clutter.

## Accessibility & Constraints

- WCAG AA contrast: all text ≥ 4.5:1
- Min touch target: 44px
- No color-only indicators — use text + icon
- Focus states: outline + background shift
- Mobile-first: 320px base, scale to 1400px max
- No dark mode (brand decision)

## Design System Status

- ✅ OKLCH palette configured (warm brown/rust/cream)
- ✅ Typography loaded (Fraunces + DM Sans + Geist Mono)
- ✅ Soft shadows added (warm tint, elevation hierarchy)
- ✅ Animations defined (fade-in, slide-up, smooth transitions)
- ✅ Structural zones documented
- Ready for component implementation
