# Page to Hero Interactive Lab

M02 learning engine for MSI Course / Dengklek Tech. Module 01 has five typed lesson skeletons with explicit unavailable sections. No playground or complete lesson content is present.

## Run locally

Use Node 22.12+ (environment: 26.14.0). On PowerShell use npm.cmd if script execution is restricted.

    npm install
    npm run dev
    npm run typecheck
    npm test
    npm run build
    npm run preview

Direct dependency versions are pinned in package.json. Dependencies have now been installed locally. Retain package-lock.json and use npm ci for reproducible installs.

## Source map

- src/app/App.tsx: shell, routes, error boundary and navigation.
- src/content/curriculum.ts: canonical typed module and unit metadata.
- src/components/ui.tsx: shared presentation components.
- src/features/learning/Pages.tsx: dashboard, curriculum, module overview, placeholders and not-found.
- src/styles/global.css: approved tokens and responsive styling.
- src/test/app.test.tsx: inventory and navigation smoke tests.
- src/content/lessons.ts: typed Module 01 lesson skeletons, schema checks and adjacent unit lookup.
- src/features/learning/LessonPage.tsx: reusable lesson reader, section tabs and Previous/Next navigation.

Routes include /, /curriculum, /modules/01 and /learn/01/1.2. IDs cover all five modules and 27 units. Invalid and mismatched IDs have not-found recovery. Portfolio and resources are deferred.

Vite provides local SPA fallback. A future static host must rewrite non-file routes to index.html; hosting and deployment are not configured.

## Verification

M01 verification on 2026-12-11:

- PASS: 42 Vitest component tests, including dashboard-to-curriculum navigation, five module pages, all 27 direct lesson routes, invalid/mismatched IDs, active navigation, sidebar disclosure, simulated mobile closure, skip-link semantics and route-change focus/title.
- PASS: TypeScript strict typecheck and Vite production build (`npm run build` runs both).
- PASS: 37 development-server URLs returned the SPA entry with HTTP 200 on initial and repeated requests (dashboard, curriculum, five modules, 27 lessons and three invalid routes). This checks server fallback, not browser rendering or refresh.
- PASS from initial implementation: Node-based comparison of all 27 unit IDs and titles against PRD, including module counts 5/5/6/6/5.
- NOT TESTED: actual browser rendering, mobile overflow, physical keyboard walkthrough, browser reload/back/forward, contrast and production hosting fallback. The global Playwright CLI was found, but launching it failed with EPERM while creating C:\Users\User\AppData\Local\ms-playwright. No local Playwright package was installed. JSDOM tests do not validate layout or actual keyboard tab order.
- Non-blocking tooling output: Node DEP0205 deprecation warning; tests and build still exit successfully.

Acceptance status: automated M01 gates pass; final visual/browser acceptance remains pending. No application defects were found in the executed checks. M01 was accepted for M02 implementation by the owner.

Before final M01 acceptance, manually verify in a browser:

1. Navigate dashboard → curriculum → Module 01 → Unit 1.2; refresh, then use back/forward and confirm the title and active link.
2. At 1366px, 768px and 375px widths, check for clipped controls or horizontal overflow, and expand/collapse the sidebar. On mobile, choosing a unit should close it.
3. Use Tab/Shift+Tab and Enter/Space to check the skip link, links and sidebar button; confirm visible focus and that hidden sidebar links are skipped.
4. Open invalid module/unit URLs and use the recovery link. Confirm text contrast and readability. Production-host fallback remains a later release check.

The owner assignment authorizes M01 despite historical documentation-only notes. Approved DESIGN_SYSTEM.md v1.0 resolves older pending-design notes. The approved source documents remain unchanged.

Tooling references: https://vite.dev/guide/ , https://tailwindcss.com/docs/installation/using-vite , https://reactrouter.com/start/declarative/installation .

M02 verification: 47 Vitest tests, typecheck and production build passed. The five Module 01 lessons expose only declared tabs; all 27 units remain navigable. Browser layout and keyboard behavior still need a real browser review. Stop at M02 and await owner review before M03.


