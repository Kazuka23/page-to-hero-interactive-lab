# Codex Working Rules — Page to Hero Interactive Lab

**Repository:** `page-to-hero-interactive-lab`  
**Owner:** Dengklek Tech / MSI Course  
**Current status:** DOCUMENTATION ONLY. **Do not implement the website until the owner explicitly assigns a milestone.**

## 1. Read before acting

Read in this order:
1. `docs/PRD.md` — product goals, scope, user needs, acceptance requirements.
2. `docs/TECHNICAL_SPEC.md` — architecture, sandbox, validation, data model, quality constraints.
3. `docs/IMPLEMENTATION_PLAN.md` — milestone scope and stage gates.
4. `docs/DESIGN_SYSTEM.md` — visual direction and design tokens. **Its v1.0 visual selections were approved by the owner on 2026-12-11.**
5. `references/` may contain older teaching materials: reference only, **not** the approved curriculum baseline.

If documents conflict, do not silently choose. Report the contradiction and request owner decision. For course objectives and unit titles, prioritize the approved v1.0 course decisions represented in the PRD and implementation plan; do not silently restore content or requirements from older PDF/PPT.

## 2. Scope and approval

- Work **only on the milestone explicitly assigned by the owner**. Merely reading this file is not authorization to begin code work.
- Before modifications, provide a short plan: expected files, risks, assumptions, and required verification.
- After modifications, run relevant typecheck/build/test commands, report what ran, the results, and anything not tested.
- Deliver a changed-file list, acceptance checklist (pass/fail/not tested), and outstanding risks.
- Stop after the assigned milestone; do not start another without owner approval.
- Do not add unrequested product features, app integrations, infrastructure, or visual brand inventions.

## 3. Course invariants

- One-on-one beginner course. **One personal portfolio** is the student's final product, not a professional web developer curriculum.
- Five modules and 27 units; 90-minute core session, flexible number of meetings.
- C1–C5 are tutor-assessed competencies, not something earned merely by clicking lessons.
- Student portfolio uses **plain HTML/CSS/JavaScript without a framework**.
- Interactive Lab may use React/TypeScript/Vite (per `docs/TECHNICAL_SPEC.md`).
- Level 1 **Basic Maintenance** without AI: edit text, image, color, link, repair a simple file-path error.
- Student-facing lesson wording primarily in Bahasa Indonesia.
- Never fabricate learner personal information, projects, experience, or completion status.

## 4. Architecture and safety

- Frontend-only MVP; **no backend, auth, database, payment, AI chatbot, leaderboard, certificates, or analytics by default**.
- Keep lessons in structured content data, not hard-coded into navigation components. Use stable IDs.
- Module 01 HTML/CSS editor preview must remain isolated in a restrictive sandboxed iframe. **No arbitrary user JavaScript execution** in the prototype.
- Avoid granting permissions that defeat sandbox isolation. Do not directly inject untrusted student HTML into the main React DOM.
- Validator checks learning criteria rather than exact source-string equality. Never weaken preview isolation to inspect iframe state.
- External tasks (VS Code folder creation, AI-assisted construction, GitHub/Vercel) need checklist/manual tutor verification, not fake automatic detection.
- Treat browser-local student content as private; do not collect unnecessary PII or expose credentials.

## 5. Milestone guardrails

- **M01:** app foundation only — project setup, routing, shell, navigation, canonical IDs and placeholders. No code playground or completed 27-unit curriculum.
- **M02:** reusable learning reader and unit navigation. No playground engine.
- **M03:** HTML/CSS editor, isolated preview, reset, validation and tests. No arbitrary JS execution.
- **M04:** finish and tutor-test Module 01 (units 1.1–1.5), plus C1 checkpoint.
- **M05:** remaining 22 units, worksheets and external practice. Optional local progress only after explicit P1 approval.
- **M06:** tests, accessibility, browser/security review and release preparation; publishing requires owner approval.

## 6. Engineering standards

- Use TypeScript strict typing, small composable components, and accessible semantic UI.
- Prefer a small set of compatible dependencies; pin and document versions when implementing.
- Use consistent design tokens from approved `docs/DESIGN_SYSTEM.md`; do not substitute a different palette or branding without owner approval.
- Routes must work on direct load and refresh; invalid module/unit IDs show a useful not-found state.
- Preserve learner editor drafts during ordinary tab navigation; reset affects only the current exercise.
- Tests should cover navigation, content schema, preview safety, validation, and responsiveness as relevant to assigned milestone.
- Never claim tests passed if they were not run. Never claim actual student learning was measured by automated checks.

## 7. Reporting template for Codex

- **Milestone assigned:**
- **Plan / expected files:**
- **Changes made:**
- **Build/typecheck/tests executed and results:**
- **Acceptance criteria:** Pass / Fail / Not tested
- **Security or accessibility findings:**
- **Known gaps / decisions needed:**
- **Next step:** Stop; await owner review and authorization.

## 8. Initial hold point

The documents have been prepared for later Codex use. Do not create application code, run a scaffold command, install dependencies, or deploy anything until the owner explicitly starts **M01 — Application Foundation**.
