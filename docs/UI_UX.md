# PAGE TO HERO — UI/UX REDESIGN SPECIFICATION

**Project:** Page to Hero Interactive Lab / MSI Course / Dengklek Tech  
**Version:** 1.0 — Owner-directed redesign, 12 December 2026  
**Status:** Approved direction (palette, minimalist visual language, interactions); implementation details below are acceptance targets and may be adjusted for usability.  
**Scope:** Visual and interaction redesign of the *existing* React / TypeScript / Vite application after M06. This is NOT a new site, a new curriculum, or a rewrite of the learning engine.

## 1. Purpose

Replace the flat, browser-default-looking educational interface with a warm, modern, editorial-minimalist learning experience. The site should feel thoughtful and alive, but **learning, legibility, and code editing always come before animation**.

### Existing UI observations (12 December screenshots)

- Top navigation is a row of bright-blue text links with limited sense of selected location or hierarchy.
- The large text button **“Sembunyikan kurikulum”** dominates sidebar controls unnecessarily.
- Module/unit navigation reads like an unstructured list of links; the active lesson state is visible but not refined.
- Expansive white/grey fields and utilitarian boxes produce a flat and inconsistent visual rhythm.
- Lesson titles, explanatory text, tabs, and information cards do not yet form a cohesive visual system.

**Reference:** The supplied Richard Mille menu recording inspires *thin dividing lines, a two-line menu trigger, careful typography, a large yet disciplined menu composition, and smooth reveal transitions*. Do **not** copy Richard Mille's dark luxury imagery, menu content, logos, or exact implementation. Translate the principle into a warm education product.

## 2. Non-negotiable product boundaries

1. Preserve all M01–M06 features: 27 units; lesson, practice and challenge routes; editor, sandboxed preview, validation, reset, worksheets, navigation, and C1–C5 tutor checkpoints.
2. Preserve canonical IDs, existing URL behavior, data contracts, and the safety model for the HTML/CSS playground. **No unsafe iframe permissions or arbitrary student JavaScript**.
3. Do not rewrite lesson content, invent student progress, or change assessment rules in a design pass.
4. Content and primary UI labels remain Indonesian. Use semantic HTML, keyboard-accessible controls, and correctly announced expanded/selected states.
5. No backend, auth, gamification, fake statistics, or new business features.
6. There should be a usable non-animated version of every important screen.

## 3. Visual identity

### 3.1 Brand palette — 60 / 30 / 10 guidance

| Role | Name | HEX | RGB | Intended use |
|---|---|---|---|---|
| Primary ~60% | **Oat Milk** | `#EEE5D4` | `238, 229, 212` | Page canvas, calm major surfaces, navigation background |
| Secondary ~30% | **Forest Green** | `#1D4A35` | `29, 74, 53` | Headlines, navigation text, sidebar, selected controls, accents on major sections |
| Accent ~10% | **Tomato Red** | `#F2462E` | `242, 70, 46` | Deliberate CTA highlights, small indicators, interaction details; never large glaring fields |

**60/30/10 is a visual-balance principle, not a requirement to count every pixel.** Accessibility and legibility take precedence. Do not mix the previous bright-blue palette back in.

### 3.2 Supporting neutrals and semantic tokens

| Token | Suggested value | Role |
|---|---|---|
| `--color-canvas` | `#EEE5D4` | Global background |
| `--color-surface` | `#F8F4EB` | Readable lesson cards/panels |
| `--color-surface-strong` | `#FFFDF8` | Editor-adjacent cards and dense reading areas |
| `--color-forest` | `#1D4A35` | Primary text, dark pills, strong borders |
| `--color-forest-soft` | `#DCE6DB` | Selected unit/pill backgrounds on light surfaces |
| `--color-accent` | `#F2462E` | Focused accent, not long body copy |
| `--color-text` | `#193D2D` | Default body text, near-forest |
| `--color-muted` | `#52675A` | Secondary text, subject to contrast testing |
| `--color-divider` | `#C6CDBE` | Subtle borders and separators |
| `--color-focus` | `#F2462E` | Clear 2px+ visible keyboard focus with offset |
| `--color-editor-bg` | `#12221B` | Distinct dark code editor; syntax colors must be readable |

Avoid tomato red for small text on Oat Milk: it may fail normal-text contrast. Use tomato for decoration, icon marks or adequately contrasted emphasis. For important semantic errors, use a separately contrast-tested error combination and text, not color alone.

### 3.3 Typography

- **Headings:** `Sora` (if licensed/served reliably), fall back to `system-ui, sans-serif`. Use semi-bold, not all-caps everywhere.
- **Body/UI:** `Plus Jakarta Sans` (if licensed/served reliably), fall back to `system-ui, Segoe UI, sans-serif`.
- **Code:** `ui-monospace, SFMono-Regular, Consolas, monospace`.
- Load no more than necessary font weights (body 400/500/600, display 600/700). Use `font-display: swap`; retain useful offline fallbacks.
- Target body ~16–17px / line-height 1.55–1.7; lesson prose line length ~62–72ch; clear desktop lesson title clamp ~28–44px; sidebar 13–15px. Avoid extremely thin or decorative display type in lessons.

### 3.4 Layout and surface treatment

- Spacious but efficient layout: aligned baselines, intentional whitespace, visible content hierarchy.
- Thin divider lines, restrained 1px strokes, 12–18px radii, minimal shadows; avoid giant rounded blocks, excessive gradients, glassmorphism, and gratuitous cards inside cards.
- Light canvas with forest-green text and alternating restrained surface shades. Do not fill the entire reading panel with saturated forest green.
- Use consistent 4/8/12/16/24/32/48 spacing tokens.
- Cards should read as **information**, not as generic rectangles: strong titles, meaningful grouping, hover affordance only if interactive.

## 4. Application navigation

### 4.1 Centered top navigation + sliding pill

- Visually center the navigation group containing **Beranda / Kurikulum / Portofolio / Referensi**.
- Each item has a relevant outline icon and text label (for example: house, book-open, briefcase-business, library). Use **one consistent icon library** (prefer Lucide React) and consistent stroke width.
- Active route has a smooth **sliding pill** indicator; forest-green filled pill with cream text/icons is the preferred default. Other items use forest text and a subtle hover surface.
- Animate pill geometry smoothly (Motion shared-layout effect or equivalent). Do **not** animate away the label; respect `prefers-reduced-motion`.
- Active route must be inferred from the real router state (not separate fake state). On direct URL load/refresh, the correct item is highlighted.
- Keep a brand mark/name on the left and a sensible right-side balance so the menu is genuinely centered; avoid nav collisions at 1024px widths.
- On smaller widths, use a compact accessible menu/dialog; avoid squeezing all four labels and icons into a single narrow row.

### 4.2 Curriculum control: two-line menu icon

- Replace the oversized **“Sembunyikan kurikulum”** text button with a small, elegant **two-horizontal-line menu toggle**. The control remains accessible with `aria-label="Tampilkan kurikulum"` / `"Sembunyikan kurikulum"`, `aria-expanded`, and `aria-controls`.
- In the desktop lesson view, keep a legible curriculum sidebar by default. The two-line control collapses/expands it, allowing additional reading or code workspace.
- When collapsed, the content expands without jarring layout jumps. Keep the toggle discoverable, not hidden inside hover-only UI.
- On mobile/tablet, use an overlay/drawer curriculum menu with backdrop, close icon, Escape handling, keyboard focus management, and focus return to trigger.
- Menu reveal: gentle vertical/side fade + subtle stagger of module groups. Inspiration from Richard Mille's organized vertical menu and fine separators, **not a full-screen cinematic experience during lessons**.

### 4.3 Curriculum list content and states

- Modules are distinct groups separated by hairlines and generous but measured spacing.
- A module heading is a clearly readable **number + title**, optionally accompanied by a chevron that controls unit visibility. Long titles wrap naturally.
- Unit rows have a deliberate hit target (~44px): index, unit title, small optional state marker, and sufficient padding.
- On hover, shift background tint/border subtly, and optionally translate text 2–3px; never move whole columns violently.
- Selected unit has a forest-green treatment or warm active capsule + left accent marker, with text **“Sedang dibuka”** only if helpful. Not solely a color difference.
- Keep scrolling independent and predictable. Switching units must not unexpectedly collapse the curriculum or lose editor drafts.
- No fake completion icons, achievement states, or auto-awarded mastery.

## 5. Page templates

### 5.1 Beranda

- Editorial, welcoming hero: one clear learning promise, short supporting copy, and a useful CTA (e.g. “Mulai belajar”).
- Well-spaced module overview cards with real counts/titles, an intentionally restrained accent mark, and relevant icons where they help recognition.
- The design should feel inviting to a beginner without overwhelming them with animation or marketing copy.

### 5.2 Kurikulum overview

- Strong heading, brief description, five clearly distinct module sections.
- Module cards/rows may reveal progressively as scrolled, but must display instantly with reduced motion or disabled JS animation.
- Visualize real structure/sequence only; don't invent progress percentages.

### 5.3 Lesson page (highest priority)

- Keep the lesson title and objective at the top, not excessively far apart.
- Above the reading surface show a small module/unit eyebrow, then a prominent forest title, short objective, and clear primary action.
- Distinct **Pelajari / Latihan / Tantangan** tabs when content exists. Active tab uses a compact sliding indicator/pill, visible selected state and keyboard semantics.
- Paragraphs remain readable, with well-designed educational callouts, examples, diagrams, and cards. Use subtle dividers to create rhythm.
- Preserve previous/next navigation, actual URL state, and content hierarchy.
- Avoid scroll animations on every paragraph; long materials must stay comfortable for sustained reading.

### 5.4 Playground / practice

- **Preserve established layout:** Instructions left, HTML/CSS editor center, isolated preview right when enough width; adapt into tabs/stack on smaller screens.
- Code editor retains a **dark, high-contrast theme**, distinct from Oat Milk surroundings. Do not apply green cream backgrounds to code syntax indiscriminately.
- Keep editor focus, selection, caret, keyboard shortcuts, vertical scroll, drafts, and resets reliable. No GSAP DOM manipulation inside CodeMirror.
- Preview remains a true sandbox. Do not wrap or hijack the iframe's own scrolling with Lenis.
- `Reset`, `Periksa jawaban`, hints, errors, and validation feedback have useful states and accessible labels. Never let visual effects delay a learning result.

### 5.5 Portofolio and Referensi

- Apply the same type, spacing, icons and navigation; use meaningful empty/not-ready states if data is absent.
- No placeholder claims, fabricated assets, or unrelated ornamental sections.

## 6. Motion system — restrained, meaningful, performant

**Library ownership:** GSAP + ScrollTrigger for *scroll-driven text/section reveals*; Motion for *React component entry/exit, card hover, and sliding pills*; Lenis for *smooth scrolling only on suitable main-document scroll contexts*. Do not assign the same element's transform/opacity to both GSAP and Motion.

### 6.1 GSAP + ScrollTrigger

- Animate **selected section headings** word-by-word as they enter the viewport: modest translateY (about 12–20px) + fade, stagger approximately 0.03–0.06s/word, reveal once. Use SplitText or a comparably accessible word wrapper.
- Prefer heading reveals on landing/overview sections; lesson headings must be visible immediately on entry, with at most a quick entrance. Repeated route switches should not replay distracting sequences.
- Preserve an accessible, unsplit heading for screen readers. Clean up split/timelines and ScrollTriggers on unmount. Handle font loading and responsive resizing.
- Never wrap student-written HTML, editable editor code, form labels, or feedback text in word-splitting animation.

### 6.2 Motion for React

- Card entrances: subtle fade and 8–16px vertical displacement over ~0.3–0.5s; small stagger for groups, not every scroll item.
- Interactive cards: on hover elevate ~2–4px or gently deepen the border/surface; on press return firmly. Keyboard focus must receive equivalent visible affordance.
- Navbar sliding pill and lesson tabs: shared-layout transition with moderate spring damping, no excessive bounce.
- Curriculum drawer enter/exit: short, predictable 0.2–0.35s movement; no long cinematic delay before students can select a lesson.

### 6.3 Lenis

- Use only for page-level smooth navigation where it helps. **Do not globally hijack wheel/touch/scroll behavior** in the CodeMirror editor, embedded preview, independently scrolling sidebar, dropdowns, or modal/drawer.
- Integrate Lenis with ScrollTrigger's update/ticker as documented. Avoid duplicate `requestAnimationFrame` loops and disconnect cleanly on unmount.
- Preserve hash links, deep links, history restoration, keyboard navigation, and reasonable scroll positioning on route changes.
- Disable/reduce smooth scrolling for `prefers-reduced-motion: reduce`; retain native scroll behavior on constrained/touch devices if integration is not robust.

### 6.4 Reduced motion + fallback

- `prefers-reduced-motion: reduce`: no word staggering, no transform-heavy entrances, no smooth-scroll interpolation; content appears without delay.
- Static fallback must remain fully readable if animations fail to initialize.
- `opacity: 0` must never leave headings permanently invisible because a GSAP trigger did not fire.
- Motion is a detail, not a progress or validation indicator.

## 7. Icons

- Use Lucide React consistently for global navigation, actions, disclosure arrows, checklists, and small informational cues. Do not mix emoji icon styles or multiple random sets.
- Pair icons with text for main navigation and learning actions. Icon-only curriculum toggle must have an accessible name.
- Keep icons roughly 18–20px in navigation, stroke width consistent, decorative SVGs hidden from assistive technology.
- Iconify may be consulted for special imagery later, but is not necessary for this milestone.

## 8. Accessibility, responsiveness, and UX QA

- Contrast target: WCAG 2.2 AA for text and important controls; test actual combinations (especially tomato red and muted green).
- Keyboard: Tab/Shift+Tab focus progression, Enter/Space for controls, Escape to close mobile drawer, arrow keys if implementing a true tab pattern.
- Responsive checks: **360, 390, 768, 1024, 1366px** and an ultrawide desktop. No horizontal page overflow; independent editor overflow is acceptable.
- Touch controls ~44px hit targets where practical, no hover-only controls.
- Test browser zoom at 200%, long lesson titles, long module names, text reflow, and tab/sidebar persistence.
- Check page reading with JavaScript animation disabled and `prefers-reduced-motion` enabled.
- Maintain good performance: avoid layout thrashing, large page-entry sequences, and animation-induced rerenders while typing in CodeMirror.

## 9. Implementation sequence (for Codex)

**A. Audit:** Inspect existing components, router, content rendering, playground architecture, current `docs/DESIGN_SYSTEM.md` and `AGENTS.md`. Report major visual/technical conflicts briefly; do not silently discard security or learning requirements.

**B. Tokens and typography:** Define reusable CSS variables, font stacks, spacing, states, background/surface hierarchy. Replace legacy default-blue link styles across navigation and lesson panels.

**C. Navigation:** Center top menu with icons and route-driven sliding pill; accessible two-line curriculum toggle, enhanced module/unit list, desktop collapse and mobile drawer.

**D. Screen polish:** Update lesson header, tabs, educational callouts/cards, overview and practical exercise surfaces. Preserve content, validation and editor behavior.

**E. Motion:** Add targeted GSAP word reveals, Motion card/pill behaviors, and carefully scoped Lenis; ensure cleanup and reduced motion.

**F. Verification:** Run tests, typecheck, build, focused browser QA including editor/playground interactions, reduced-motion and responsive checks; fix regressions within redesign scope.

## 10. Definition of done

- [ ] All 3 brand colors are visibly applied with calm 60/30/10 balance and tested contrast.
- [ ] Top nav centered on desktop; icons + text; pill follows active route even after refresh.
- [ ] Large “Sembunyikan kurikulum” button replaced by accessible two-line icon toggle.
- [ ] Curriculum list has meaningful module hierarchy, spacing, dividers, active state, hover and keyboard focus.
- [ ] Mobile curriculum drawer can open/close, escape, return focus, and select a unit.
- [ ] Lesson page and all main routes share typography, surfaces, and interaction conventions.
- [ ] GSAP scroll word reveals, Motion card/pill animations, and Lenis work without interfering with editor, preview or sidebar scroll.
- [ ] Reduced-motion experience has no forced animation and no hidden content.
- [ ] All existing 27 units, routes, assessments, reset, drafts, validation, sandbox isolation and checkpoints still work.
- [ ] Typecheck, tests, build and focused browser checks are reported with real results (not assumed success).
- [ ] No unrelated feature changes; no auto-commit, push or deployment.

## 11. Documentation ownership and overrides

`docs/DESIGN_SYSTEM.md` from 11 December used a **proposed** blue/light-neutral palette. This owner-directed specification **supersedes that palette and related visual choices**, while retaining the existing educational UX and safety constraints. On implementation, reconcile the old design-system document with this spec, noting the owner-approved colors and styling so future agents don't restore the old blue design.

`AGENTS.md`, PRD, technical and implementation documents still govern scope, architecture, safety, and curriculum unless explicitly contradicted by this owner-requested **visual-only** redesign. If a genuine requirement conflict remains, flag it rather than improvising.

## 12. Official library references

- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- GSAP SplitText: https://gsap.com/docs/v3/Plugins/SplitText/
- Motion for React: https://motion.dev/docs/react
- Lenis and ScrollTrigger integration: https://github.com/darkroomengineering/lenis
- Lucide Icons: https://lucide.dev/icons/

---

**Owner's design intent:** *“Warm oat milk canvas, forest-green structure, tomato-red personality. Minimalist but alive: a subtle premium rhythm, not an animated distraction. A student should want to keep learning.”*
