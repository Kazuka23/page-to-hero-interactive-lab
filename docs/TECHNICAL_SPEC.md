# Technical Specification — Page to Hero Interactive Lab

**Product ID:** MSI-PTH-LAB  
**Version:** 1.0  
**Date:** 2026-12-11  
**Status:** Approved design direction documented; pending implementation instructions  
**References:** `PRD.md`, `IMPLEMENTATION_PLAN.md`

## 1. Architecture overview

Build a **client-side learning web application** that reads structured curriculum data and renders lesson, exercise and project-guidance experiences. No server-side persistence or student accounts in the MVP. Code playground uses a constrained, sandboxed document preview.

**Critical separation**:
- **Lab app stack (recommended):** React, TypeScript, Vite, React Router, Tailwind CSS, CodeMirror 6.
- **Student portfolio stack (course requirement):** plain HTML, CSS and JavaScript, without framework/build tooling.

Do not make a React app the student's final portfolio; the two products have different roles.

## 2. Recommended stack and boundaries

| Layer | Proposed choice | Notes |
|---|---|---|
| Client framework | React + TypeScript | Components/state; avoid needlessly complex state architecture. |
| Build tool | Vite | Static client output. |
| Routing | React Router | Direct navigation and reload supported by host fallback. |
| Styling | Tailwind CSS | Centralize tokens; final brand design separately approved. |
| Editor | CodeMirror 6 | HTML/CSS modes, syntax highlighting, keyboard editing/undo. |
| Curriculum data | Validated TypeScript/JSON objects | Content separate from rendering logic. |
| Persistence | In-memory for prototype; localStorage optional P1 | No account or cloud sync. |
| Preview | Sandboxed iframe | HTML/CSS only in prototype. |
| Hosting | Static deployment | Configure SPA route fallback if needed. |

Pin versions when implementing after checking current compatibility and official package guidance. Avoid adding large libraries or a database merely because they are common in learning platforms.

## 3. Application modules

1. **App Shell** — header, sidebar, main area, responsive navigation, router and error boundary.
2. **Learning** — module overview, lesson rendering, tabs, adjacent-unit navigation.
3. **Practice** — editor, preview controller, validators, exercise feedback, reset/hints.
4. **Portfolio** — brief worksheet, project checklist, external instructions (full MVP).
5. **Progress** — optional completion/draft persistence, explicitly separated from tutor mastery.
6. **Content** — canonical curriculum, units, exercises, references; no JSX lesson text hard-coded into the navigation shell.

### Suggested logical project layout (not generated yet)

- `src/app/` — router and app composition.
- `src/components/` — common presentation controls.
- `src/features/learning/` — module/lesson pages and navigation.
- `src/features/playground/` — editor, preview, validator, feedback.
- `src/features/portfolio/` — brief and checklists.
- `src/features/progress/` — persistence and progress models.
- `src/content/` — modules, units, exercise payloads.
- `src/styles/` — brand tokens and global rules.
- `src/test/` or tests near relevant modules — unit, component, integration and e2e tests.

Folders are recommendations; Codex may adapt names but must maintain separation of concerns.

## 4. Routing and navigation contract

| Path | Behavior |
|---|---|
| `/` | Dashboard, resume entry point. |
| `/curriculum` | Five module index. |
| `/modules/:moduleId` | Overview and unit list. |
| `/learn/:moduleId/:unitId` | One unit, context-sensitive Learn/Practice/Challenge views. |
| `/portfolio` | Brief and project tracking (full MVP). |
| `/resources` | Glossary and references (full MVP). |

URL is the stable identity of a unit. Tab state may be component state or a query parameter; either way, back/forward and simple lesson navigation must work. Unknown unit IDs should show a human-readable not-found state, not a runtime exception. Modules 02–05 may show explicit **coming later** states during the Module 01 prototype (do not pretend those lessons are complete).

## 5. Curriculum data contracts (conceptual, no code)

### Module fields

`id`, `order`, `title`, `description`, `competencyId`, `unitIds`, optional `checkpointDescription`.

### Unit fields

`id`, `moduleId`, `order`, `title`, `objective`, `lessonType` (or allowed section types), `learnContent`, optional `practices[]`, optional `challenges[]`, optional `completionCriteria[]`, optional `resourceIds[]`.

### Exercise fields

`id`, `unitId`, `title`, `instructions`, `starterFiles` (HTML/CSS; JS **not executable** in prototype), `previewSettings`, `validationRules`, optional `hints[]`, `successMessage`, `failureMessages`.

Identifiers must be **stable and unique**, with visible user-facing unit IDs (`1.1` ... `5.5`). The counts and titles in `PRD.md` are canonical. Normalize internal slugs separately if useful.

### Type integrity

- A conceptual unit may omit exercise/editor data.
- A guided external-task unit may have checklist data but no code editor.
- A unit can have multiple exercises; each editor draft is isolated by exercise ID.
- Validate imported content on build/startup so missing fields and broken links are caught before release.
- Lesson content and generated preview HTML are **not trusted source code** for the host application.

## 6. Editor requirements

- Use CodeMirror 6 (recommended) with HTML and CSS highlighting, keyboard editing, indent handling and undo/redo.
- Expose HTML and CSS as distinct editable contexts when an exercise needs both, even if stored in one exercise object.
- Do not rely on textarea-only editing for the production prototype unless approved as a fallback.
- Unmount/remount or tab switching must not silently destroy the user's current draft.
- Keep editor state independent for each active exercise; **Reset** only resets that exercise.
- Offer clear editing affordances (label, active file/tab, reset and check controls).

## 7. Live-preview security design

**Threat model:** arbitrary HTML/CSS entered by a student must never be trusted as host-application HTML, and should not be able to control the outer application, read its local state, or navigate the top-level browsing context.

### Prototype security decisions

1. Render generated HTML/CSS inside a **sandboxed iframe**, not with raw HTML insertion into the React app.
2. Use a strict sandbox with **no `allow-scripts` and no `allow-same-origin`** for student-entered preview content in Module 01.
3. Consider CSP restrictions inside the preview document, e.g. blocking network fetches, external resources, forms, navigation, and object/embed content where feasible, while allowing inline CSS needed by exercises. Test browser behavior rather than assuming sandbox alone prevents external asset loads.
4. Prefer a synthetic self-contained document for preview (e.g. `srcdoc`), with no default connection to application state.
5. Validate safe handling of malformed HTML, dangerous URLs, attempted form submissions and large inputs. Restrict preview content length to a reasonable, documented limit.
6. Do not grant a combination of iframe capabilities that would allow preview to escape sandbox isolation. Do not permit student scripts in the prototype.
7. Validation must not execute code from editor using `eval`, dynamic functions, script tags or app-context insertion.

**JavaScript unit 1.4** should use a tutor-authored, predefined interactive demonstration outside the student-editable sandbox. If unrestricted JS editing becomes a future requirement, write a **new security design** with a distinct execution origin, permissions, message validation, operational limits and security review before enabling it.

### Preview update behavior

Edits update a draft. Debounce document rendering (initial UX target around 300–500 ms after typing stops). Show a resilient preview boundary and a helpful status on failures; do not erase the input. On reset, restore the original HTML and CSS of the exercise. Preview viewport can resize for later responsive tasks.

## 8. Validation engine

Implement validators as **declarative exercise-specific rules** against a safe parse or controlled preview result, not arbitrary snippets of executable code supplied in lesson data.

Recommended rule families:
- **HTML structure:** required tag exists, heading or paragraph has nonempty content, value changed from initial text.
- **CSS result:** verify requested visible/effective property, accounting for equivalent declarations and cascades when possible.
- **Content:** URL/text not empty and relevant constraints satisfied; avoid ungrounded assertions about the student's identity.

Avoid exact full-source string comparison. A passed rule is *exercise completion*, not automated certification. A failed rule produces localized actionable feedback (e.g. “Periksa isi `<h1>`”) without revealing the entire solution by default.

**Evaluator trust boundary:** parsing DOM in a detached/inert context must be evaluated for safe handling of resource loads and active content; avoid inserting untrusted markup into the parent page. For effective CSS checks that require rendering, use a specifically secured inspection mechanism or a safe whitelist-based validator; do not weaken sandbox permissions simply to read the iframe DOM. If automated checking cannot safely determine an outcome, defer to a manual check.

## 9. State and storage

Four distinct state categories:

| Category | Examples | Prototype behavior |
|---|---|---|
| Navigation | active module/unit/tab | URL and UI state |
| Editor | draft HTML/CSS per exercise | client memory, retained within session |
| Exercise | check result, hints | client state |
| Progress | unit completion, draft persistence | optional P1 local storage later |

For P1 persistence: version stored records, namespace by exercise ID, handle unavailable/corrupted localStorage gracefully, explain to user that data are device/browser-local, and offer a confirmed clear action if a clearing feature is built. Never collect passwords, API tokens, private IDs or unnecessary personal information. Portfolio Brief may contain personal profile copy; if stored, communicate privacy and avoid third-party analytics by default.

## 10. Interface and responsive contract

- Laptop-first, but accessible at smaller widths.
- Desktop practice: Instructions / Editor / Preview in three columns with sensible minimum sizes and possibility to collapse global sidebar.
- Mobile: Instructions above Code/Preview switcher; do not force three tiny columns.
- Semantic headings, labels, keyboard support, visible focus, sufficient contrast and responsive typography.
- Present **error**, **needs revision**, **passed** as distinguishable states with explanatory text, not color alone.
- Resizable panels are P1; not a prototype blocker.
- Final color tokens, font and visual treatment await design-system approval; build architecture so these can change without content rewrites.

## 11. Quality attributes

- **Reliability:** malformed student code cannot crash host UI.
- **Performance:** responsive editing and preview updates on ordinary laptops; avoid render on every keystroke if expensive.
- **Maintainability:** content editable separately from view components.
- **Accessibility:** navigation and exercise controls accessible via keyboard.
- **Privacy:** minimal data collection, no account/backend for MVP.
- **Compatibility:** current stable Chrome, Firefox and Edge; test direct route reload with hosting.
- **Security:** isolated preview and defense against unwanted resource loads and navigation.

## 12. Testing strategy and acceptance gates

### Unit tests

Exercise rule parsing, validator outcomes, curriculum ID uniqueness, data schema and adjacent-lesson navigation.

### Component/integration tests

Lesson renderer by unit type, editor state after tab change, reset scope, feedback states, invalid IDs and app error boundaries.

### End-to-end tests

- Open `/curriculum`, navigate to `1.2` by route, reload and go back.
- Edit heading and paragraph; preview updates; Check Answer yields passed only after criteria.
- Reset restores initial HTML/CSS.
- Switch Learn/Practice/Challenge and return without losing draft.
- Mobile Code/Preview tabs operate and remain usable.
- Attempts at `<script>`, external resource injection, top navigation or malformed tags do not compromise the host or run scripts (test against real browsers).

### Teaching acceptance

Tutor runs a real learning session with Module 01. Record whether student understands what to edit, sees preview feedback, and completes an independent challenge without AI. Fix major UX issues before implementing Modules 02–05.

## 13. Milestone technical deliverables

1. **Foundation:** app boots, theme tokens, basic routes, navigation, initial unit data schema and empty state handling.
2. **Learning:** content rendering, unit tabs and next/previous routes, Module 01 lesson skeleton.
3. **Playground:** CodeMirror, isolated preview, reset, validation feedback and tests.
4. **Module 01 prototype:** complete five unit content and C1 activities, accessibility and safety pass, manual learning trial.
5. **Full MVP:** remaining 22 units, portfolio worksheet, guided external work, optional P1 local progress.
6. **QA/release:** cross-browser checks, regression, security review, deployment config and teaching rehearsal.

**Do not implement Milestones 2–6 just because Milestone 1 is assigned.** Each milestone needs its own explicit instruction and review.

## 14. Unresolved design and operational decisions

- Brand color/typography assets and final UI system need separate approval.
- Exact location and availability of the Lab hosting account must be decided before deployment.
- Local progress saving and resizable panels are P1 unless promoted explicitly.
- Any future JS editing/execution requires a new, reviewed security architecture.

## 15. Definition of done for prototype

The prototype is acceptable only when all five Module 01 units render, navigation and deep links work, basic HTML/CSS exercises edit correctly, iframe preview is isolated, Reset and at least one Check Answer work, controls are accessible, tests pass, and a tutor-led learning rehearsal finds no blocking confusion. Technical completion alone is **not** an educational acceptance.
