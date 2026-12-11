# Codex Implementation Plan — Page to Hero Interactive Lab

**Version:** 1.0  
**Date:** 2026-12-11  
**Status:** Work breakdown approved for *planning only*; no implementation initiated  
**Source of truth:** `PRD.md` and `TECHNICAL_SPEC.md`

## 1. How to use this plan

Codex should read both source documents before each milestone. **Assign only one milestone at a time**. After each delivery, inspect the changed files, run applicable tests, review UI in the browser, and obtain owner approval before moving on. The current request authorizes **documentation only**, not repository setup or application code.

Suggested workflow: Design system approved (2026-12-11) → Owner explicitly assigns Milestone 01 → Codex implements only Milestone 01 → review and fixes → assign Milestone 02 → etc.

## 2. Scope by milestone

| Milestone | Core tasks | Deliverables | Acceptance gate |
|---|---|---|---|
| M01 Foundation | React/TypeScript/Vite setup, routing, app shell, tokens, navigation, content types | Running shell, dashboard, curriculum, module/lesson placeholders | Deep routes work, sidebar responds, invalid IDs safe, no premature features |
| M02 Learning Engine | Structured module/unit content, reader, Learn/Practice/Challenge tabs, adjacent navigation | Working lessons for Module 01 skeleton and reusable templates | Content type determines UI, tab state safe, 1.1–1.5 navigable |
| M03 Playground Engine | CodeMirror HTML/CSS editor, secure iframe preview, debounce, reset, validation, feedback | Reusable exercise system and tests | Isolated preview, sensible validation, no app crash, no script execution |
| M04 Module 01 Pilot | Author five units, examples, exercises, C1 checkpoint, refine responsiveness/accessibility | Tutor-testable Module 01 | Five units accurate, challenge passes/fails correctly, teaching rehearsal passes |
| M05 Full Curriculum | Modules 02–05 (22 units), guided tasks, brief worksheet, project checklist, resources; optional P1 persistence if approved | All 27 units and project support | Tutor checks each unit and external workflow; no fake completion claims |
| M06 QA & Release | Cross-browser, e2e/security tests, accessibility, regression, hosting config, teaching rehearsal | Stable release candidate | No blockers; owner signs off prior to public release |

**Milestone boundaries are strict.** A complete-looking dashboard with fake cards is not a substitute for tested navigation and real lesson types; conversely do not build auth/database in M01.

## 3. Recommended supporting work before M01

### D00 — Visual design system approval (human decision)

**Complete (2026-12-11).** Owner approved `docs/DESIGN_SYSTEM.md` v1.0. Use approved tokens and branding; changes need owner review. Design approval does not authorize implementing M01.

### D01 — Module 01 content QA (teaching decision)

Approve final student-facing wording for units 1.1–1.5, starter HTML/CSS, one guided practice and one verifiable challenge for each applicable unit, and C1 tutor checkpoint. Keep content aligned with Detailed Syllabus v1.0.

These decisions can progress in parallel with technical preparation, but must be resolved before M04 acceptance.

## 4. Detailed task groups

### M01 — Application Foundation

- Initialize static client app using agreed stack; pin compatible packages.
- Create route map and safe not-found states.
- Add header, collapsible curriculum sidebar, dashboard/curriculum and module overview scaffold.
- Define canonical module/unit metadata including all 27 IDs, but do **not** invent full content for future modules.
- Display unavailable lessons as clearly marked placeholders until implemented.
- Add basic smoke tests and documented startup/build checks.
- **Do not:** build AI API integration, login, backend, full playground or full curricula.

**Owner review:** Can the user find Module 01, enter Unit 1.2, return, reload and open the same link directly?

### M02 — Learning Experience

- Implement reusable lesson page and context-aware Learn/Practice/Challenge sections.
- Render all Module 01 lesson skeletons from structured data, never hard-coded navigation pages.
- Preserve drafts when switching tabs within a lesson (or explicitly keep editor mounted/state retained).
- Add Previous/Next, active-unit indication and accessibility behaviors.
- Add content schema/unit tests.
- **Do not:** complete the playground in this step.

**Owner review:** Does each unit show correct type of content and logical navigation without empty editors?

### M03 — Playground Engine

- Integrate CodeMirror HTML/CSS editing and starter-file switching.
- Build safe `srcdoc` sandboxed iframe preview, including appropriate restrictive CSP and security testing.
- Debounce preview updates, handle invalid input and preserve user drafts.
- Implement Reset scoped to active exercise.
- Implement declarative validation for at least HTML-heading and CSS-property exercises; return actionable statuses.
- Add tests for script blocking, resource loading, navigation attempts, reset and validation cases.
- **Do not:** enable arbitrary JavaScript execution in student snippets.

**Owner review:** Can the student reliably edit, preview, reset and check answers without unexpected execution or page failures?

### M04 — Module 01 Prototype and Pilot

- Complete 1.1 Website & Browser (visual classification).
- Complete 1.2 HTML Basics (heading/paragraph editing).
- Complete 1.3 CSS Basics (color/background/font size editing).
- Complete 1.4 JavaScript Introduction (safe, fixed interactive demo, not code execution).
- Complete 1.5 Portfolio Anatomy (identify standard sections).
- Deliver C1 challenge assessing simple HTML/CSS edits and oral explanation prompt.
- Validate laptop and mobile layouts; perform tutor-guided usability trial.

**Owner review:** Can a beginner complete Module 01 with limited guidance and explain what changed?

### M05 — Full Curriculum MVP

- Author real, tutor-reviewed content for Modules 02–05 (22 units).
- Build guided external-task checklists for VS Code, GitHub and deployment.
- Build Portfolio Brief worksheet and copy functionality.
- Add project checklist and resources/glossary.
- Add maintenance challenges with manual vs automatic verification clearly differentiated.
- If approved, add versioned browser-local draft/progress storage with privacy notices.
- Verify links and technical steps close to release.

**Owner review:** All 27 units serve the approved competencies; external task completion is not falsely auto-verified.

### M06 — Quality, Security and Release

- Run automated tests and manual end-to-end walkthroughs.
- Audit iframe sandbox, CSP, malformed input and attempted script/navigation.
- Validate accessibility and responsive behavior.
- Verify SPA deep-link hosting fallback.
- Run a full tutor/student rehearsal and document issues.
- Produce short operator documentation for maintaining lesson content.
- Obtain explicit owner sign-off before deployment to public domain.

## 5. Issue templates for Codex (instructions, not code)

### General milestone prompt template

> Read `PRD.md` and `TECHNICAL_SPEC.md`, then implement **Milestone [ID] only** as defined in `IMPLEMENTATION_PLAN.md`. Preserve the scope boundaries and current approved curriculum. Before editing, summarize the intended files/components and identify assumptions or conflicts. Implement the smallest complete change set for this milestone. Run available type/build/tests, report results and known limitations, and list any acceptance criteria not met. Do not add accounts, backend, AI chatbot, gamification, or any feature outside the assigned milestone. Do not proceed to the next milestone without explicit approval.

### Initial Codex instruction for M01 (use **only after** owner authorizes coding)

> Read all three project documents. Work only on **M01 — Application Foundation**. Use the recommended React/TypeScript/Vite stack, with routing, modular curriculum metadata, basic dashboard/curriculum/module/lesson routes, collapsible sidebar, responsive app shell and an accessible not-found state. Include canonical identifiers for five modules and 27 units, but do not generate full lessons, playground, fake grading, auth, backend or deployment workflows. Apply approved design tokens; if no design system is provided, use neutral temporary styling and report this. After implementation, run typecheck/build and relevant tests, then provide a changed-file summary and screenshot/test notes for review. Stop after M01.

### Review prompt following each milestone

> Audit the completed Milestone [ID] against the applicable sections of `PRD.md`, `TECHNICAL_SPEC.md`, and `IMPLEMENTATION_PLAN.md`. Separate **pass**, **fail**, and **not tested**. Identify scope creep, navigation issues, accessibility problems, security issues, and any content mismatch. Recommend only fixes needed for this milestone. Do not begin the next milestone.

## 6. Change management

- Maintain a decision log for deviations from approved requirements.
- Changes to course competency, portfolio scope, unit count, or JS sandbox rules require owner approval.
- Avoid combining architecture changes with large content additions unless needed for acceptance.
- Keep user-visible lesson copy consistent across Interactive Lab, PPT, e-book, and Tutor Guide.
- If a browser or hosting behavior differs from documentation, verify it before altering the teaching flow.

## 7. Explicit hold point

**Do not start implementing the website now.** The deliverables from this document set are planning artifacts only. Wait for an explicit owner instruction assigning the first coding milestone to Codex.
