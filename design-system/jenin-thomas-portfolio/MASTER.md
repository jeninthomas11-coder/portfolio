# Design System: Jenin Thomas.M Portfolio

Generated with UI/UX Pro Max design intelligence (`--design-system`, `product: portfolio`, `style: minimalism-and-swiss-style`, `typography: Tech Startup (Space Grotesk + DM Sans)`, `icons: Phosphor`).

## 1. Visual Direction & Pattern
- **Pattern:** Storytelling Portfolio (`Hero + About + Skills + Featured Project + Education & Credentials + Contact + Footer`)
- **Style:** Minimalism & Swiss Style with crisp light surfaces, subtle glassmorphism on sticky navigation, clean 1px borders, generous whitespace, and clear visual hierarchy.
- **Theme Mode:** Light mode only (white backgrounds `#FFFFFF`, soft gray surfaces `#F8FAFC` / `#F1F5F9`, Royal Blue & Indigo accents).

## 2. Color Tokens

| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| Background | `#FFFFFF` | `--color-bg` | Primary page canvas & cards |
| Soft Surface | `#F8FAFC` | `--color-surface` | Alternating section backgrounds |
| Muted Surface | `#F1F5F9` | `--color-surface-muted` | Pill badges, subtle icon wells |
| Foreground | `#0F172A` | `--color-text` | Primary headings & body copy |
| Muted Text | `#475569` | `--color-text-muted` | Secondary copy, metadata, captions |
| Subtle Text | `#64748B` | `--color-text-subtle` | Helper labels |
| Primary (Royal Blue) | `#2563EB` | `--color-primary` | Primary CTAs, active nav indicators |
| Primary Hover | `#1D4ED8` | `--color-primary-hover` | Primary button hover, accessible text links |
| Primary Tint | `#EFF6FF` | `--color-primary-tint` | Subtle royal blue badge/icon background |
| Accent (Indigo) | `#4F46E5` | `--color-accent` | Gradient stops, secondary highlights, timeline accents |
| Accent Hover | `#4338CA` | `--color-accent-hover` | High-contrast indigo text & hover states |
| Accent Tint | `#EEF2FF` | `--color-accent-tint` | Subtle indigo badge/tag background |
| Border | `#E2E8F0` | `--color-border` | Card borders, section dividers |
| Border Strong | `#CBD5E1` | `--color-border-strong` | Interactive card hover borders |
| Focus Ring | `#2563EB` | `--color-ring` | Visible `:focus-visible` keyboard outline |

## 3. Typography
- **Font Pairing:** `Space Grotesk` (Headings / Display) + `DM Sans` (Body / UI) + `JetBrains Mono` (Technical tags & code accents)
- **Google Fonts Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap');
```
- **Scale:**
  - Hero Display (`h1`): `clamp(2.25rem, 4.5vw, 3.5rem)`, weight `700`, line-height `1.1`, letter-spacing `-0.03em`
  - Section Title (`h2`): `clamp(1.75rem, 3vw, 2.25rem)`, weight `700`, line-height `1.2`, letter-spacing `-0.02em`
  - Card Title (`h3`): `1.25rem`, weight `600`, line-height `1.35`
  - Body Lead: `1.125rem`, line-height `1.7`
  - Body Default: `1rem`, line-height `1.65`
  - Caption / Tag: `0.8125rem`–`0.875rem`, weight `500`

## 4. Layout, Spacing & Radii
- **Container Max Width:** `1160px` with responsive horizontal padding (`20px` mobile, `32px` tablet, `40px` desktop)
- **Spacing Rhythm (8px base):** `8px`, `16px`, `24px`, `32px`, `48px`, `64px`, `96px`
- **Section Vertical Padding:** `64px` mobile, `88px` tablet/desktop
- **Border Radius:**
  - Cards: `16px` (`--radius-lg`)
  - Buttons / Inputs: `10px` (`--radius-md`)
  - Badges / Pills: `9999px` (`--radius-full`)
- **Breakpoints:**
  - Mobile: `390px` (tested down to `375px`)
  - Tablet: `768px`
  - Desktop: `1024px`, `1440px`

## 5. Icons & Accessibility
- **Icon Library:** `@phosphor-icons/react` (consistent `regular`/`duotone` stroke weight, `aria-hidden="true"` when decorative beside visible text, explicit `aria-label` on icon-only buttons).
- **Accessibility:**
  - Skip-to-content link for keyboard navigation
  - WCAG AA contrast (>= 4.5:1 for all text)
  - Visible focus ring (`2px solid #2563EB`, `outline-offset: 3px`)
  - Mobile drawer with smooth CSS slide transition, `aria-expanded`, `Escape` key close, and focus return
  - `prefers-reduced-motion` support disabling non-essential animations and smooth scroll transitions

## 6. Anti-Patterns to Avoid
- Do not use emojis as UI or navigation icons.
- Do not invent metrics, experience, skills, or awards not present in `reference/Jenin_Thomas_Resume.pdf`.
- Do not add dark mode by default or cluttered heavy drop shadows.
- Do not allow horizontal overflow at `390px`, `768px`, or `1440px`.
