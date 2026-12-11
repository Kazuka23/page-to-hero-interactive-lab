# Product Requirements Document (PRD)

**Product:** Page to Hero Interactive Lab  
**Product ID:** MSI-PTH-LAB  
**Organization:** Dengklek Tech — MSI Course  
**Version:** 1.0 (approved scope, documentation baseline)  
**Date:** 2026-12-11  
**Status:** Ready for Codex planning; implementation not authorized by this document alone  
**Related:** `TECHNICAL_SPEC.md`, `IMPLEMENTATION_PLAN.md`

## 1. Executive summary

Page to Hero Interactive Lab is a web-based companion for a **private, one-to-one course** helping a beginner student build a **personal portfolio website with AI**. It combines concise lessons, hands-on code experiments, live preview, guided external tasks, and competency checkpoints. It is **not** intended to train a professional web developer or replace the tutor.

The course includes **five modules and 27 units**. Sessions have **90 minutes of core instruction**, but the number of meetings is **not fixed**. Completion depends on the student producing and publishing a usable personal website and demonstrating **Level 1 — Basic Maintenance** without AI.

**Crucial distinction:** the *student's portfolio project* uses plain HTML, CSS, and JavaScript **without a framework**. The *Interactive Lab platform itself* may use React/TypeScript and other web-app tooling.

## 2. Problem and opportunity

Beginners can struggle to connect source code to rendered websites, lose focus switching between multiple tools, and copy a tutor's steps without independently reproducing them. The platform provides an approachable place to experiment with small examples before working in VS Code on the real portfolio.

### Product goal

Enable the student to learn concepts, experiment safely, follow portfolio-building exercises, and demonstrate understanding, using a consistent interface across the course.

### Success definition

The product is successful when the student can use it to move from a lesson to a practical action, see immediate feedback where appropriate, and transfer the action to the actual portfolio. The **course** is complete only when the tutor verifies competencies C1–C5; clicking through lessons or passing automated checks alone is insufficient.

### Non-goals

- IDE replacement or full professional coding environment.
- Backend/database development by the student.
- Advanced web development, frameworks, algorithms, or programming contests.
- Public multi-student LMS, payments, community, leaderboard, certificates, or tutor administration.
- Built-in AI chatbot or autonomous portfolio generation.
- Automatic grading of subjective skills or all external tasks.
- Running untrusted server-side code.

## 3. Users, context, and learning model

**Primary:** one beginner student (currently a school student); primarily on a laptop/desktop.  
**Supporting:** a tutor demonstrating concepts and verifying skills; **no account/role segregation for v1**.

Instruction model: **Learn → Practice → Verify**, embedded in project-based and mastery-based learning. Modules represent competencies, **not** numbers of sessions. Any unit may be revisited; lessons are not automatically locked by progress.

### Competencies

| ID | Competency | Observable outcome |
|---|---|---|
| C1 | Web Literacy | Explain browser/HTML/CSS/JS simply and edit basic HTML/CSS. |
| C2 | Tool Literacy | Open, locate, preview, and edit files of a local web project. |
| C3 | AI-Assisted Creation | Create brief/prompt, generate and review a working personal portfolio using AI. |
| C4 | Basic Maintenance | Edit text, image, color, and links; fix a simple path issue without AI. |
| C5 | Publication & Updates | Publish a portfolio and make a visible update to its public version. |

### Course completion

The tutor must verify all five checkpoints, including five maintenance tasks without AI and a post-deployment update. Automated exercise completion is a *practice signal*, not proof of mastery.

## 4. Curriculum inventory — canonical 27 units

| Module | Unit | Title | Learning activity |
|---|---|---|---|
| 01 Website Fundamentals | 1.1 | Website & Browser | Identify website, webpage, browser and URL. |
| 01 | 1.2 | HTML Basics | Edit heading and paragraph in playground. |
| 01 | 1.3 | CSS Basics | Edit text/background colors and font size. |
| 01 | 1.4 | JavaScript Introduction | Observe/test a predefined button interaction; no free JS execution needed for prototype. |
| 01 | 1.5 | Portfolio Anatomy | Identify Navbar, Hero, About, Projects, Contact, Footer. |
| 02 Environment & Tools | 2.1 | Code Editor | Open VS Code and identify core areas. |
| 02 | 2.2 | Project Structure | Create project folder and basic files. |
| 02 | 2.3 | Local Preview | Open `index.html` in browser/Live Server. |
| 02 | 2.4 | AI Coding Assistant | Recognize the tool and limits of workspace access. |
| 02 | 2.5 | Development Workflow | Edit, save, preview, review. |
| 03 Ideation & AI-Assisted Building | 3.1 | Portfolio Planning | Fill personal Portfolio Brief. |
| 03 | 3.2 | Landing Page Anatomy | Order portfolio sections. |
| 03 | 3.3 | UI Design Fundamentals | Choose typography, color, spacing, references. |
| 03 | 3.4 | Prompting Fundamentals | Form prompt using brief, content and constraints. |
| 03 | 3.5 | AI-Assisted Implementation | Build first portfolio version in external workspace. |
| 03 | 3.6 | Iteration & Review | Make at least two targeted revisions. |
| 04 Basic Customization & Maintenance | 4.1 | Code Navigation | Locate code for visual elements. |
| 04 | 4.2 | Content Editing | Update names, descriptions, project content. |
| 04 | 4.3 | Image Management | Replace images; understand `src` and file paths. |
| 04 | 4.4 | CSS Customization | Change basic colors and typography. |
| 04 | 4.5 | Links & Navigation | Change/test `href` and navigation. |
| 04 | 4.6 | Basic Troubleshooting | Fix broken file/image/link path. |
| 05 Testing, Deployment & Updates | 5.1 | Website Testing | Check content, links, images, mobile display, privacy. |
| 05 | 5.2 | Git & GitHub Basics | Create and populate repository. |
| 05 | 5.3 | Website Deployment | Publish using hosting (baseline GitHub + Vercel). |
| 05 | 5.4 | Website Updates | Update content and verify public site changed. |
| 05 | 5.5 | Final Project Handover | Record URL, folder, repository, update procedure. |

The teaching content, interactive exercises, and e-book/PPT share these unit identifiers. Do not invent additional required modules or redefine mastery targets without product-owner approval.

## 5. User journey and information architecture

1. **Dashboard:** explain journey, link to last activity, show curriculum entry point.
2. **Curriculum:** five modules and unit listings; no locked-unit requirement.
3. **Module overview:** goals, ordered units, checkpoint.
4. **Lesson:** Learn / Practice / Challenge sections or tabs (only those applicable).
5. **Portfolio:** project brief and high-level project checklist (full MVP).
6. **Resources:** glossary, reference links and supplementary guidance (full MVP).

### Proposed routes

| Route | Page |
|---|---|
| `/` | Dashboard |
| `/curriculum` | Curriculum |
| `/modules/:moduleId` | Module overview |
| `/learn/:moduleId/:unitId` | Unit lesson |
| `/portfolio` | Portfolio worksheet/checklist |
| `/resources` | Reference material |

A lesson has one stable URL; moving between Learn, Practice and Challenge should not destroy the current exercise draft. The user can move backward, forward, and revisit any unit. Unavailable material must be explicitly labeled rather than exposed as broken links.

## 6. Core UX

### Learning View

A clear lesson title, objective, short conceptual explanation, visual example and obvious transition to practice. Avoid dense text and unnecessary controls.

### Practice View

**Desktop layout:** instructions (approx. 25%), code editor (approx. 40%), preview (approx. 35%). These are design starting points, not mandatory fixed widths; allow adequate minimum widths and responsive fallback. Sidebar may collapse for focus.  
**Mobile layout:** instructions followed by switchable Code/Preview views, rather than three squeezed columns.

### Shared controls

Previous/Next, lesson context, editor reset, Check Answer where supported, progressive hint where supported, distinguishable success/incomplete/error feedback, keyboard accessibility and visible focus.

### Lesson types

| Type | Primary units | Behavior |
|---|---|---|
| Concept lesson | All | Explanations, examples, comprehension prompts. |
| Code playground | 01, 04 | Starter HTML/CSS, editor, preview, reset, targeted evaluation. |
| Guided external setup | 02 | Step instructions and completion checklist; external work verified by tutor. |
| Portfolio worksheet | 03 | Fill/copy brief; no AI auto-generation. |
| External project task | 03–05 | Explain work in VS Code/AI/GitHub/hosting; verify result. |
| Final challenge | 04–05 | Clear criteria; manual tutor verification when automation is unsuitable. |

A unit may have zero or more practice exercises. Do not render an empty editor on theory-only pages.

## 7. Functional requirements

| ID | Requirement | Priority | First relevant release |
|---|---|---|---|
| FR-01 | List modules/units clearly | P0 | Prototype |
| FR-02 | Open any unit freely | P0 | Prototype |
| FR-03 | Read lesson and examples | P0 | Prototype |
| FR-04 | Edit starter code in browser | P0 | Prototype |
| FR-05 | See updated live preview | P0 | Prototype |
| FR-06 | Reset active exercise only | P0 | Prototype |
| FR-07 | Check supported exercise against criteria | P0 | Prototype |
| FR-08 | Previous/Next navigation | P0 | Prototype |
| FR-09 | Guided checklists for real-world work | P0 | Full MVP |
| FR-10 | Create and copy Portfolio Brief | P0 | Full MVP |
| FR-11 | Contextual hints | P1 | After prototype |
| FR-12 | Local progress/draft persistence | P1 | Full MVP, if approved |
| FR-13 | Resizable panels | P1 | After prototype |
| FR-14 | Copy/download example | P1 | After prototype |
| FR-15 | Tutor assessment dashboard | P2 | Future, not MVP |

### Exercise workflow

Load starter files → Edit → Debounced preview → Check Answer → Actionable feedback → Continue/retry/reset. Reset must require no manual copying. Check Answer must not equate arbitrary code text with correctness if equivalent solutions exist.

### Validation examples

- HTML heading exercise: `<h1>` exists, is nonempty, differs from initial content; paragraph also changed where required.
- CSS styling exercise: use the *effective resulting property* or robust structural analysis, not naive text matching that rejects equivalent CSS syntax.
- External tool work, visual judgment, prompt quality: tutor review rather than automated pass.

Show **exercise completed** separately from **competency verified by tutor**. Do not automatically award course completion from the platform alone.

## 8. Release plan

### Prototype (Module 01 only)

Application foundation, navigation, unit reader, five complete Module 01 units, HTML/CSS editor, isolated live preview, reset, at least one fully functioning automated challenge, Previous/Next and responsive layout. JavaScript unit uses a predefined demo, *not unrestricted execution of user JS*. No accounts or backend.

### Full MVP

Modules 02–05, all 27 units, guided checklists, Portfolio Brief, resources, maintenance exercises, deployment instructions and optionally local progress persistence. Keep the student portfolio in plain HTML/CSS/JS regardless of the Lab's implementation stack.

### Later / out of scope

Accounts, cloud sync, tutor dashboard, gamification, LMS features or free-form execution of untrusted JS without a separate security design.

## 9. Acceptance criteria — product-level

**Navigation:** module/unit links work; active item obvious; back/forward, direct URL and reload work; no unexplained dead links.  
**Lessons:** correct objectives/content by unit, appropriate tabs only, consistent IDs with curriculum.  
**Playground:** starter code editable; preview updates; reset restores active starter code; Check Answer returns understandable feedback; invalid code cannot crash the host UI.  
**Safety:** student HTML/CSS isolated; no user script execution in prototype; parent app state and storage inaccessible to preview; no sensitive material embedded.  
**Usability:** workable on ordinary laptop, keyboard navigable, mobile fallback; tab switching does not unexpectedly erase drafts.  
**Teaching:** Module 01 exercises align to checkpoint C1; auto grading is not misrepresented as tutor verification.

## 10. Measures of quality

Do not invent course success statistics. In usability trials, observe whether the student can: find the current lesson, understand instructions, change code, recognize preview results, retry a challenge, and repeat a basic change in the real portfolio. Record friction and revise the UX before scaling to all modules.

## 11. Dependencies, constraints, risks

- **External platforms:** VS Code, AI assistant, GitHub and Vercel may change menus or policies. Verify official docs close to teaching and include alternatives if a service fails.
- **No fictional portfolio claims:** use genuine content and clearly labeled placeholders.
- **No secrets:** never solicit API keys, passwords or private identification in code prompts, worksheets, repositories or previews.
- **Content reuse:** PPT, e-book, Tutor Guide, and Lab must share curriculum unit IDs but play different instructional roles.
- **Prototype first:** require product-owner review of Module 01 experience before full-curriculum implementation.

## 12. Open implementation decisions (not authorization to expand scope)

- Exact visual theme/typeface and branded assets are a **separate design-system approval**.
- Whether P1 local progress persistence is included in the initial full MVP, and whether clear/reset controls are needed.
- Exact exercise-specific validators and sample lesson copy, to be specified during milestone content production.
- Deployment host of the **Lab platform** (can be static hosting); portfolio course currently uses GitHub + Vercel baseline.

## 13. Document change control

The approved direction is preserved here. Any change to the five modules, 27 units, final portfolio scope, Basic Maintenance requirement, or privacy/security boundaries needs owner approval before implementation. Codex should implement **only** the milestone explicitly assigned in `IMPLEMENTATION_PLAN.md`, not this entire PRD in one pass.
