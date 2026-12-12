# Page to Hero Interactive Lab

Frontend-only learning companion for the MSI Course / Dengklek Tech one-on-one portfolio course. The Lab uses React, TypeScript, and Vite. The student's portfolio remains plain HTML, CSS, and JavaScript without a framework. All 27 approved units are available. C1–C5 are assessed by the tutor; exercise feedback and self-reported checklists never award mastery.

## Local commands

Use Node 22.12+ and the pinned `package-lock.json`. On PowerShell, use `npm.cmd` if script execution is restricted.

```text
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run preview
```

The app has no backend, account, cloud sync, or analytics. Portfolio Brief and handover fields remain in memory during a tab session and clear on reload. Playground drafts are also in memory, separated by exercise ID. Reset restores only the current exercise.

## Content and safety boundaries

- `src/content/curriculum.ts`: canonical five modules and 27 unit IDs and titles.
- `src/content/lessons.ts` and `src/content/m05Lessons.ts`: objectives, Indonesian explanations, examples, and section links.
- `src/content/exercises.ts`: HTML/CSS starter code and declarative validation rules.
- `src/content/guides.ts`: external work checklists and tutor evidence.
- `src/content/checkpoints.ts`: tutor criteria for C1–C5.
- `src/content/resources.ts`: glossary and official reference links.
- `src/features/portfolio/Portfolio.tsx`: Portfolio Brief and handover worksheet.

The editor preview uses a `srcdoc` iframe with an empty `sandbox` attribute and restrictive CSP. Only a small HTML and CSS subset reaches the frame. Student scripts, links, forms, images, frames, external CSS resources, and arbitrary JavaScript execution are blocked. Validators inspect the same filtered HTML/CSS that the preview shows. Each source file is limited to 20,000 characters for preview and validation. Details and update steps are in [Content Maintenance](docs/CONTENT_MAINTENANCE.md).

## QA and release boundary

Run the build, then start `npm run preview` on `127.0.0.1:4173`. With Playwright CLI and a browser available, run:

```text
playwright-cli run-code --filename=scripts/m06-browser-check.js
playwright-cli run-code --filename=scripts/browser-security-check.js
```

The browser scripts cover all 27 direct lesson routes, five checkpoints, invalid URLs, local refresh and history navigation, worksheet/checklist interactions, exercises, draft behavior, responsive widths, and preview isolation. They are not a substitute for a tutor-led learner rehearsal.

Vite dev and preview servers provide local SPA route fallback. The production host has not been selected or configured; it must rewrite unknown non-file paths to `index.html` and be tested by direct URL and refresh before publication. Publishing requires owner approval. No deployment is configured by this repository.
