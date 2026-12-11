# Page to Hero Interactive Lab — Visual Design System

**Version:** 1.0 — APPROVED  
**Date:** 2026-12-11  
**Product:** MSI Course / Dengklek Tech / Page to Hero  
**Scope:** Interactive Lab application only; not the student's final portfolio.

## 1. Intent and approval boundary

Design for a private, one-to-one beginner course. Prioritize clarity, safe experimentation, concentration, and continuity between lesson and playground. The owner already approved a learning layout with instructions, editable code, and live preview. The owner approved the light-blue visual direction, system fonts, minimal design approach, and text-only branding on 2026-12-11. These selections are the visual baseline for M01; any substantive change requires owner approval.

Do not interpret this draft as permission to begin implementation. The implementation milestone must be explicitly assigned by the owner.

## 2. Design principles

1. Learning comes first: one clear goal and action per unit.
2. Lightweight, technical but not intimidating: understated educational UI; avoid game-like embellishments.
3. Maintain strong contrast, readable code, obvious affordances, and spacious working areas.
4. Preserve the user's mental model: **instructions (left) → editor (center) → preview (right)** on sufficiently wide screens.
5. Never show UI controls that do nothing. No fake progress, unavailable actions, or automatic competency claims.
6. Reuse components, tokens, states, and lesson layout consistently across the 27 units.

## 3. Visual direction (approved)

**Style:** contemporary, light, professional educational platform with restrained blue accents and minimal decoration. No gradients required. Use calm neutral surfaces with the code editor in a distinct dark environment. Prefer system icons (Lucide) used consistently. Treat MSI Course / Dengklek Tech in the header as text branding unless approved logo assets are provided; do not invent a new company logo.

### 3.1 Color tokens (approved, light theme)

| Token | Value | Intended usage |
|---|---|---|
| `--color-background` | `#F8FAFC` | App canvas |
| `--color-surface` | `#FFFFFF` | Main cards, lesson panels |
| `--color-surface-subtle` | `#F1F5F9` | Sidebar and muted blocks |
| `--color-border` | `#CBD5E1` | Inputs, panels, dividers |
| `--color-text` | `#0F172A` | Primary foreground |
| `--color-text-muted` | `#475569` | Secondary text |
| `--color-primary` | `#1D4ED8` | Buttons, links, focus-adjacent accents |
| `--color-primary-soft` | `#DBEAFE` | Active lesson background |
| `--color-success` | `#166534` | Passed feedback text/icons |
| `--color-warning` | `#92400E` | Needs revision messages |
| `--color-danger` | `#B91C1C` | Fail/error state |
| `--color-focus` | `#2563EB` | Keyboard focus outline |

State colors must be used with text and icons, never as the only status indicator. Verify text contrast against its actual background before implementation. The palette is approved; still verify contrast in the actual implementation.

### 3.2 Editor palette (approved)

- Background: `#0F172A`; foreground: `#E2E8F0`; muted: `#94A3B8`.
- Brackets/tags: use accessible syntax theme accents, not arbitrary bright rainbow coloration.
- Editor must support clear selection, caret, line numbers when useful, visible focus, and readable code. Do not hardcode token colors into lesson content.
- Preview uses an independent white canvas by default. Its colors change only when the student's CSS changes them.

### 3.3 Typography

- **UI:** system sans-serif stack (`Inter` only if explicitly bundled/licensed and approved; default `system-ui`, `Segoe UI`, Arial, sans-serif).
- **Code:** system monospace (`ui-monospace`, `SFMono-Regular`, Consolas, monospace).
- Body: ~16px, line-height ~1.55; secondary: 14px; micro-labels: 12px minimum where practical.
- Lesson title: ~28–32px desktop, ~24px mobile. Body paragraphs limited to a comfortable line measure (~65–75 characters).
- Editor: 14–15px monospace, user-adjustable if feasible later.

### 3.4 Spacing, shape, borders

- Spacing scale (px): `4, 8, 12, 16, 24, 32, 48`.
- Panel gaps: 12–16px; main page padding: 24px desktop, 16px compact.
- Card radius: 12px; input/button radius: 8px; small badges: 6px.
- Border: visible 1px solid neutral. Prefer borders to heavy shadows.
- Minimum useful interactive hit area: target about 40–44px for primary controls.

## 4. Layout contract

### 4.1 Global shell

- Top header: brand, primary navigation, current context when relevant; approximately 64px tall.
- Left curriculum sidebar on desktop: approximately 260px; collapsible for focused practice.
- Main content: flexible width with sane maximum for reading; full available width for playground.
- Active unit highlighted and identified by text and visual state.

### 4.2 Learn view

- Breadcrumb / Module XX · Unit X.Y; title; one-sentence objective.
- Clearly distinct Learn / Practice / Challenge tabs where content type supports them.
- Short explanations, visual examples, one clear next action.
- Back / Next navigation always has meaningful destinations and correct disabled states.

### 4.3 Practice view

- **Wide desktop concept:** Instructions 25%, Editor 40%, Preview 35%; ratios are starting values, not fixed widths. Maintain usable minima and collapse/stack before panels become too cramped.
- Challenge header is always visible enough to keep the goal in view.
- Controls: `Reset`, `Check answer`, and optional `Hint`; do not insert nonfunctional `Run`, `Save`, or `Download` controls.
- Preview clearly labeled and isolated. Status and feedback appear near the action and use plain language.
- Collapse the sidebar if more workspace is needed; panel resizing is P1, not mandatory in prototype.

### 4.4 Narrow and mobile

- Mobile shows instructions and tabs to switch between Code and Preview; avoid tiny side-by-side editing.
- Preserve touch and keyboard usability, text readability, and visible status.
- Laptop is the primary teaching target; do not promise a complete IDE experience on mobile.

## 5. Component inventory and behavior

| Component | Essential states and expectations |
|---|---|
| Global Header | Brand name, navigation; keyboard-accessible |
| Curriculum Sidebar | Collapsed/expanded, active unit, completed unit only when grounded |
| Module Card | Title, short objective, count of units, clear open action |
| Lesson Tabs | Current, inactive, unavailable if content absent; keyboard controls |
| Code Editor | Focus, active file tab, editing, undo/redo; readable syntax |
| Preview Panel | Waiting/ready/error; no unsafe script execution |
| Button | Default, hover, active, focus-visible, disabled, loading as applicable |
| Feedback | Passed, needs revision, preview error, with text not color only |
| Hint | Hidden/revealed; should not reveal full solution by default |
| Guided Checklist | Checked/unchecked, explicitly self-reported, not automatically mastery-graded |
| Worksheet | Labeled fields, copy output; disclose local retention if enabled |

## 6. Microcopy and language

- Student-facing primary text: **Bahasa Indonesia**, approachable but clear and grammatically correct.
- Technical terms such as HTML, CSS, JavaScript, Hero, Navbar, and Live Preview may remain English with brief Indonesian explanations.
- Task instruction formula: **action + target + expected result** (e.g., "Ganti isi judul utama dengan namamu. Periksa perubahan pada preview.").
- Error messaging explains what to check without blaming the learner. Avoid empty praise, jargon dumps, fake completion, and invented student information.
- Success feedback must distinguish "exercise passed" from "tutor verified mastery".

## 7. Accessibility and motion

- Target WCAG 2.2 AA practices for contrast, semantic structure, labels, keyboard navigation, and focus.
- Do not rely solely on icons or color to communicate statuses.
- Motion limited to subtle interaction feedback; respect reduced-motion preference.
- Do not auto-scroll while learner types or unexpectedly discard changes when switching tabs.

## 8. Explicit exclusions

No cartoon mascots, badges/XP/leaderboards, animated confetti, aggressive dashboard charts, mock student statistics, or decorative imagery without an educational purpose. No photo-heavy hero on the lab dashboard. No newly invented MSI logo. No duplicate built-in AI chat or backend.

## 9. Visual QA checklist for each milestone

- At laptop widths, lesson and playground fit without clipped essential controls.
- Active navigation and action states are obvious, with visible keyboard focus.
- Long HTML/CSS lines remain editable; editor scrolling does not break surrounding layout.
- Feedback is textually clear; preview uses its own visual context.
- Responsive layout respects the actual content; no fixed three-column UI on small viewports.
- Styling follows tokens rather than hard-coded per-screen values.
- All text labels are consistent in Indonesian, and missing content is marked as unavailable rather than fabricated.

## 10. Approval record

**Approved by owner:** 2026-12-11.

- Restrained light-blue and neutral palette: approved.
- System-font typography: approved.
- Minimal aesthetic, without mascot or heavy animations: approved.
- Text-only MSI Course / Dengklek Tech branding until actual approved assets are supplied: approved.

Design tokens form the M01 baseline. Any changes to branding or primary visual direction require explicit owner approval. This approval does not itself authorize code implementation.
