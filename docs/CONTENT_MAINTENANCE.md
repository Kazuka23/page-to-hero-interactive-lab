# Content maintenance and release checks

This guide is for a tutor or maintainer updating the Lab. Preserve the approved five modules, 27 units, one personal portfolio outcome, and tutor-assessed C1–C5 competencies. Student-facing copy should remain primarily in Bahasa Indonesia. Do not create fictional learner details, projects, experience, or completion status.

## Editing a unit

1. Find its stable ID and approved title in `src/content/curriculum.ts`. Keep IDs consistent across lessons, exercises, guides, e-book, and teaching slides.
2. Update the objective and Learn blocks in `src/content/lessons.ts` for Module 01, or `src/content/m05Lessons.ts` for Modules 02–05. Keep examples short, concrete, and aligned with the unit objective.
3. A Practice or Challenge section points to an exercise in `src/content/exercises.ts`, a manual guide in `src/content/guides.ts`, or the Portfolio Brief worksheet for Unit 3.1. Do not show an empty editor on theory or external-task units.
4. For a playground exercise, keep student code to HTML/CSS. The preview allows a restricted HTML/CSS subset in `src/features/playground/preview.ts`. Rules in `src/features/playground/validate.ts` must check what the learner can see in that preview. Do not enable arbitrary student JavaScript or relax iframe isolation to inspect it.
5. For external tasks, write observable steps and tutor evidence. A checkbox records only the learner's self-report. VS Code, AI-assisted construction, GitHub, Vercel, and work on the real portfolio require direct tutor review.
6. Review checkpoint wording in `src/content/checkpoints.ts` when a lesson changes. C4 requires five maintenance tasks on the real portfolio without AI; C5 requires a visible update after publication.

## Verify a content change

Run `npm run typecheck`, `npm test`, and `npm run build`. Open the changed unit by direct URL and reload it. Use its tabs, editor or checklist, Previous/Next links, and the relevant module checkpoint. Check at laptop and narrow widths. Inspect the browser console and verify external documentation links close to teaching, since service menus can change.

For changes to preview or validation, rerun both Playwright CLI scripts listed in `README.md` against the local production preview. Check malformed code, blocked scripts/resources/navigation, answer feedback, draft retention, and reset. Automated exercise success must continue to say that the tutor verifies competency separately.

## Before a public release

The owner must select a static host and approve publication. Configure that host's SPA fallback so `/modules/:moduleId`, `/learn/:moduleId/:unitId`, `/portfolio`, and `/resources` load directly and after refresh. Test the deployed host, not only Vite's local preview. Conduct a tutor-guided learner rehearsal and record confusion or blocked tasks. Verify official external-service instructions and links again. Do not claim course mastery from application state.
