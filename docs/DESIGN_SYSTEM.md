# Page to Hero Design System

**Version:** 2.0 · 2026-12-12
**Status:** Owner-approved redesign baseline. This supersedes the blue/neutral palette and system-only type selection approved on 2026-12-11.
**Source of detailed interaction requirements:** [UI_UX.md](UI_UX.md)

## Visual direction

Page to Hero is a warm, editorial learning workspace. Learning content and code editing remain more prominent than animation. The product uses thin dividers, purposeful spacing, restrained 12–18px radii, and few shadows. No mascot, invented logo, fake progress, or decorative image is part of this design.

| Role | Token | Value | Use |
|---|---|---|---|
| Canvas | `--color-background` | `#EEE5D4` Oat Milk | Page and navigation background |
| Primary | `--color-primary` | `#1D4A35` Forest Green | Headings, links, selected controls |
| Accent | `--color-accent` | `#F2462E` Tomato Red | Small marks and focus ring |
| Surface | `--color-surface` | `#F8F4EB` | Cards and lesson panels |
| Strong surface | `--color-surface-strong` | `#FFFDF8` | Dense reading and practice panels |
| Soft selection | `--color-primary-soft` | `#DCE6DB` | Hover and selected light surfaces |
| Body | `--color-text` | `#193D2D` | Main text |
| Muted | `--color-text-muted` | `#52675A` | Secondary text |
| Divider | `--color-border` | `#B8C4B5` | Hairlines and controls |
| Editor | `--color-editor-bg` | `#12221B` | CodeMirror surface only |

The 60/30/10 Oat Milk, Forest Green, Tomato Red ratio is visual guidance, not a pixel quota. Tomato Red is not used for small body text on the light canvas because contrast may be insufficient. Semantic success, warning, and error feedback also uses plain language.

## Typography and spacing

- Display: Sora 600/700 where available, then system sans. Body/UI: Plus Jakarta Sans 400/500/600 where available, then system sans. Code: system monospace.
- Body is 16px or larger with about 1.6 line height. Lesson prose stays around 62–72 characters per line.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48px. Controls target at least 44px height where practical.
- Both font stacks retain readable offline fallbacks. Fonts must not delay visible content.

## Components and behavior

- Desktop header centers the four route-driven navigation items, each with a Lucide outline icon and text. The active item has a Forest Green sliding pill. Mobile uses a compact menu.
- The curriculum is a legible desktop sidebar and an accessible mobile drawer. A two-line icon button controls it and announces its state. Module groups have dividers; the selected unit has both contrast and a textual state.
- Lessons show module and unit context, title, objective, and only the applicable Pelajari, Latihan, and Tantangan tabs. Previous/next links remain available.
- Practice keeps instructions, a dark CodeMirror editor, and the isolated preview. At narrower widths, Code and Preview become switchable views. The playground sandbox, validator, reset scope, and draft behavior are unchanged by visual styling.
- GSAP/ScrollTrigger owns selected overview heading reveals. Motion owns React cards and sliding pills. Lenis is limited to suitable desktop overview scrolling. Reduced-motion users get static content and native scrolling.

## Accessibility and QA

Target WCAG 2.2 AA contrast and keyboard access. Provide visible focus, semantic controls, meaningful names for icon buttons, focus management for the drawer, and a readable static fallback. Test at 360, 390, 768, 1024, and 1366px, an ultrawide width, reduced motion, and 200% zoom. No animation may hide learning content or delay feedback.

The student-facing UI remains primarily in Bahasa Indonesia. The five-module, 27-unit curriculum, tutor checkpoints, route identity, and sandbox model remain governed by the PRD and technical specification.
