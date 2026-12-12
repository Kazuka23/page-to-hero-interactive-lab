# M06 QA summary

**Date:** 2026-12-12  
**Scope:** M01–M05 application, content, playground, worksheets, and checkpoints. No publication was performed.

## Checks completed

| Area | Result | Evidence |
|---|---|---|
| Curriculum and navigation | Pass | Vitest checks canonical 5 modules and 27 lessons. Playwright CLI opened all 27 direct unit URLs in Edge and Firefox, confirmed titles and active navigation, reloaded a deep route, used back/forward, and checked four invalid paths. |
| Lesson activities | Pass | Automated tests cover concept choices, the fixed JavaScript demo, external guide checkboxes, Portfolio Brief, and HTML/CSS exercise feedback. Browser walkthrough checked worksheet retention and copying attempt, checklist toggle, HTML/CSS validation, and reset. |
| Tutor checkpoints | Pass for presentation | C1–C5 criteria and tutor-only assessment text appeared on all five module pages. Actual competency assessment requires a tutor. |
| Preview isolation | Pass in Edge and Firefox | Playwright injected script, form, link, image, iframe, CSS breakout, and external resource URLs. Active elements were absent from preview, no attempted external requests were observed, parent storage access was blocked, and top-level navigation did not occur. |
| Validation | Pass | Added regression checks so HTML/CSS inside content stripped from preview cannot pass an exercise. Malformed CSS and source length handling remain covered by automated tests. |
| Draft behavior | Pass | Drafts survived lesson tab and ordinary route navigation in the open app, reset affected the active exercise, and reload cleared memory-only drafts. |
| Responsive and keyboard | Pass for focused checks | Edge and Firefox had no horizontal overflow at 375, 768, or 1366 px. Mobile Code/Preview switching worked. Firefox check confirmed first-Tab skip link, visible focus outline, 44 px header links, and arrow-key lesson tab selection. |
| Dependencies | Pass | Updated existing React Router, Vite, and Vitest pins. `npm audit --audit-level=high` reported zero vulnerabilities. |
| Build | Pass | Typecheck, 68 Vitest tests, and Vite production build passed. `git diff --check` found no whitespace errors. |

## Fixes made

- Validated only HTML/CSS that the preview can display; this prevents invisible markup or CSS at-rules from earning an exercise pass.
- Updated vulnerable pinned routing and build/test packages within their existing major versions.
- Added repeatable Playwright CLI production-preview checks and refreshed repository operating guidance.

## Remaining release gates and risks

- **Blocked before publication:** The owner must select and approve the Lab's static host. Configure and verify its SPA fallback by opening and refreshing deep links on that host. Local Vite preview fallback passed, but it does not prove a future host configuration.
- **Human acceptance pending:** A tutor-led beginner rehearsal, content wording review, and direct verification of external VS Code, AI, GitHub, and Vercel work cannot be replaced by automated tests. C1–C5 remain tutor-assessed.
- **Non-blocking tooling output:** JSDOM prints CSS parsing warnings in tests. Vite warns that the JavaScript bundle exceeds 500 kB; CodeMirror contributes to the bundle. Neither caused a tested workflow failure.
- **Coverage limit:** Browser checks used Edge and Firefox on this Windows environment. Other browser/OS combinations and a real deployed host were not tested.

**Release readiness:** Technical local QA passed. Public release is pending host selection/configuration, human teaching acceptance, and owner sign-off. Stop at M06; no commit, push, or deployment.
