# Yogi Portfolio — Design System (Master)

Global source of truth for every page. A page-specific file in `pages/<page>.md` overrides these rules for that page only.

Generated with the UI UX Pro Max skill (`--design-system --variance 6 --motion 6 --density 3`), then adjusted. The skill's automatic pick (Brutalism, pink/cyan palette) was rejected: it reads as "anti-design", which works against recruiters and corporate clients. The final system below uses the skill's **Portfolio/Personal** and **Developer Tool** palettes and its **Developer** typography results.

## Direction

- **Style:** Minimal Monochrome with one accent. A single bento section on the home page carries the "bold/creative" side.
- **Personality:** calm, precise, engineer-made. Monospace labels such as `// experience` are the signature.
- **Density:** spacious. Sections use `py-24`, and the container is `max-w-6xl` with a 20–32px gutter.

## Color tokens

Implemented as CSS variables in `src/styles/global.css` and exposed to Tailwind as `bg-bg`, `text-fg`, `text-accent`, and so on. Never use raw hex values in components.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#FAFAFA` | `#09090B` | Page background |
| `--surface` | `#FFFFFF` | `#111113` | Cards |
| `--surface-2` | `#F4F4F5` | `#18181B` | Insets, chips, covers |
| `--fg` | `#09090B` | `#FAFAFA` | Primary text |
| `--fg-muted` | `#52525B` | `#A1A1AA` | Body copy |
| `--fg-subtle` | `#71717A` | `#8B8B94` | Labels, meta |
| `--border` | `#E4E4E7` | `#27272A` | Hairlines |
| `--border-strong` | `#D4D4D8` | `#3F3F46` | Hover borders, ghost buttons |
| `--accent` | `#15803D` | `#22C55E` | Links, CTAs, highlights |
| `--on-accent` | `#FFFFFF` | `#052E16` | Text on accent |

Light mode uses emerald-700 so accent text and buttons pass WCAG AA (≥ 4.5:1). Brand emerald `#22C55E` is used in dark mode (≈ 9:1).

## Typography

| Role | Font | Notes |
|---|---|---|
| Display / headings | Space Grotesk Variable | `tracking-tight`, `text-balance`, weight 600 |
| Body / UI | Inter Variable | 16px+ base, line-height 1.6–1.8 |
| Labels / tags / code | JetBrains Mono Variable | Uppercase, `tracking-[0.18em]`, 12px |

All three are self-hosted through `@fontsource-variable/*`, with no Google Fonts request.

## Components

- `.btn-primary` and `.btn-ghost`: pill buttons, min height 44px.
- `.card`: `rounded-2xl`, 1px border, surface background. Hover lifts by 4px with a soft shadow.
- `.tag`: mono 11px pill for tech names.
- `.label-mono`: section eyebrow labels.
- `.dot-grid`: 28px radial dot pattern, used in the hero, the contact CTA and project covers.

## Motion

- **Scroll reveal:** add `data-reveal` and optionally `style="--reveal-i:n"` for stagger. The reveal fades in and moves up 16px over 600ms with an expo-out ease, and plays once.
- **Hero signature:** cursor-reactive dot glow drawn on a canvas, only on fine pointers. A text scramble runs on the role line, about 1.1s.
- **Page transitions:** Astro `<ClientRouter />` with the default cross-fade.
- **Hover:** 150–300ms colour and transform changes only. Never animate width or height.
- **Reduced motion:** `prefers-reduced-motion` disables the scramble, the glow and the translate effects. Content stays readable without JS.

## Accessibility checklist

- [x] Text contrast ≥ 4.5:1 in both themes
- [x] Visible `:focus-visible` ring, and a skip link
- [x] Touch targets ≥ 44px
- [x] Icon-only buttons have `aria-label`
- [x] SVG icons, no emoji
- [x] Decorative layers use `aria-hidden`
- [x] Filter results announced through `aria-live`
- [x] Responsive at 375 / 768 / 1024 / 1440
