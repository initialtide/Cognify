# Cognify — Remote Development & Content Expansion Plan

This document is the self-contained handoff and execution roadmap for continuing **Cognify** as a remote project (currently copied from the Cognito Clone baseline in `c:\Users\yosch\Downloads\Cognito Clone`).

---

## 1. Current State Summary (What Is Already Built & Verified)

### UI/UX & Interactive Features
- **Full Cognito-Style Study Workspace**: Light and Dark mode support, official SVG subject badges (`public/assets/cognito/subject-badges/*.svg`), and user avatars (`public/assets/cognito/avatars/*.svg`).
- **Notes Viewer & Active Recall (`src/pages/study/NotesViewerPage.tsx`)**:
  - Top video card with interactive clickable timestamps synced to note cards and `"Outside your course"` badges where applicable.
  - Note cards supporting `subsections` (`heading`, `bullets`, `exampleHeading`, `examples`, `diagram`), lavender `glossaryPills`, `memoryAid`, and `commonMistake` callouts.
  - Key Terms table with active-recall blur-to-reveal definitions (the blue `"TRY TO RECALL EACH DEFINITION, THEN TAP IT TO CHECK"` hint hides automatically once the student reveals at least 1 definition).
  - End-of-Notes recall checklist (`checklistPoints`).
- **Complete Study Suite**:
  - Quizzes (`QuizPlayerPage.tsx`: MCQ, multi-select, fill-in-the-blank)
  - Flashcards (`FlashcardsPlayerPage.tsx`)
  - Cheat Sheets (`CheatSheetsPage.tsx`)
  - Exam Practice (`ExamPracticePage.tsx` with keyword/numeric rubric grading in `src/utils/grader.ts`)
  - Past Papers (`PastPapersTab.tsx`)
  - Quick Search modal, Revision Session Builder, Teacher Tools, XP & Streak tracking (`src/store/AppContext.tsx`).
- **100% Paywall-Free**: Zero upgrade gates, zero locked features.

### Auto-Completeness Layer (`src/data/contentCompleteness.ts`)
`ensureCompleteCourseContent` wraps `ALL_COURSES` and `resolveCourseVariant` in `src/data/catalog.ts`. Once any course defines complete `topics` and `notes`, it automatically guarantees:
- Merged `keyTerms` combining `lesson.keyTerms` and every card's `glossaryPills`
- `>= 5` quiz questions per subtopic
- `>= 5` flashcards per subtopic (`totalFlashcardsCount: course.isMaths ? 0 : flashcards.length`)
- `>= 1` multi-part exam practice question per subtopic
- `1` CheatSheet item per topic
- `>= 6` past papers per course

### Current Curriculum Coverage

| Qualification | Subject | Status | File / Subtopics |
| --- | --- | --- | --- |
| **GCSE** | Biology, Chemistry, Physics, Maths, Business, Economics | Complete / Unlocked (All UK boards untouched) | `biologyAqa.ts`, `chemistryAqa.ts`, `physicsAqa.ts`, `mathsGcse.ts`, `igcseBusiness.ts` (28 subs, Mr Lee), `economics.ts` (33 subs, Mr Lee) |
| **IGCSE** | Biology (`0610`, CIE only) | 100/100 Full Notes (`igbio-1-1`..`10-1`) | `src/data/courses/igcseBiology.ts` (20 subtopics) |
| **IGCSE** | Chemistry (`0620`, CIE only) | 100/100 Full Notes | `src/data/courses/igcseChemistry.ts` (16 subtopics) |
| **IGCSE** | Physics (`0625`, CIE only) | 100/100 Full Notes | `src/data/courses/igcsePhysics.ts` (16 subtopics) |
| **IGCSE** | Maths (`0580` CIE + `4MA1` Edexcel Intl) | 100/100 Full Notes | `src/data/courses/igcseMaths.ts` (15 subtopics) |
| **IGCSE** | Business Studies (`0450` / `0264`, CIE only) | 100/100 6 Units (100% Mr Lee) | `src/data/courses/igcseBusiness.ts` + `business/igcse*.ts` (28 subtopics, 6 units) |
| **IGCSE** | Computer Science (`0478`, CIE only) | 100/100 10 Units (100% Craig'n'Dave) | `src/data/courses/computerScience.ts` + `cs/igcse*.ts` (24 subtopics, 10 units) |
| **IGCSE** | Economics (`0455`, CIE only, 2027 spec) | 100/100 6 Units (100% Mr Lee) | `src/data/courses/economics.ts` + `economics/igcse*.ts` (33 subtopics, 6 units) |
| **IGCSE** | English Language (`0500`, CIE only) | 100/100 6 Units / 14 Subtopics | `src/data/courses/englishLanguage.ts` + `englishLang/igcseExtraUnits.ts` |
| **IGCSE** | English Literature (`0475`, CIE only) | 100/100 6 Units / 14 Subtopics | `src/data/courses/igcseEnglishLit.ts` + `englishLit/igcseExtraUnits.ts` |
| **IGCSE** | Geography (`0460`, CIE only) | 100/100 6 Units / 14 Subtopics | `src/data/courses/igcseGeography.ts` + `geography/igcseExtraUnits.ts` |
| **IGCSE** | History (`0470`, CIE only) | 100/100 6 Units / 14 Subtopics | `src/data/courses/igcseHistory.ts` + `history/igcseExtraUnits.ts` |
| **IGCSE** | French (`0520`, CIE only) | 100/100 6 Units / 14 Subtopics | `src/data/courses/igcseFrench.ts` + `languages/igcseFrenchExtraUnits.ts` |
| **IGCSE** | Spanish (`0530`, CIE only) | 100/100 6 Units / 14 Subtopics | `src/data/courses/igcseSpanish.ts` + `languages/igcseSpanishExtraUnits.ts` |
| **A-Level** | Biology (`9700`, CIE only) | 100/100 Full Notes | `src/data/courses/alevelBiology.ts` (16 subtopics) |
| **A-Level** | Chemistry (`9701`, CIE only) | 100/100 Full Notes | `src/data/courses/alevelChemistry.ts` (16 subtopics) |
| **A-Level** | Physics (`9702`, CIE only) | 100/100 Full Notes | `src/data/courses/alevelPhysics.ts` (16 subtopics) |
| **A-Level** | Maths (`9709` CIE + `9MA0` Edexcel) | 100/100 Full Notes | `src/data/courses/alevelMaths.ts` (15 subtopics) |
| **A-Level** | Further Maths (`9231` CIE + `9FM0` Edexcel) | 100/100 6 Units / 14 Subtopics | `src/data/courses/alevelFurtherMaths.ts` + `furtherMaths/*.ts` (70 flashcards, 70 quizzes) |
| **A-Level** | Business (`9609`, CIE only) | 100/100 6 Units (100% Mr Lee) | `src/data/courses/alevelBusiness.ts` + `business/alevel*.ts` (16 subtopics, official CIE 9609 PDFs) |
| **A-Level** | Computer Science (`9618`, CIE only) | 100/100 8 Units (100% Craig'n'Dave) | `src/data/courses/alevelComputerScience.ts` + `cs/alevel*.ts` (20 subtopics, 7 official CIE 9618 PDFs) |
| **A-Level** | Economics (`9708`, CIE only) | 100/100 6 Units (100% Mr Lee) | `src/data/courses/alevelEconomics.ts` + `economics/alevel*.ts` (16 subtopics, official CIE 9708 PDFs) |
| **A-Level** | Psychology (`9990`, CIE only) | 100/100 Full Notes | `src/data/courses/alevelPsychology.ts` (18 subtopics) |
| **A-Level** | Geography (`9696`, CIE only) | 100/100 6 Units / 14 Subtopics | `src/data/courses/alevelGeography.ts` + `geography/alevel*.ts` (official CIE 9696 PDFs) |
| **A-Level** | History (`9489`, CIE only) | 100/100 6 Units / 14 Subtopics | `src/data/courses/alevelHistory.ts` + `history/alevel*.ts` (official CIE 9489 PDFs) |
| **A-Level** | Sociology (`9699`, CIE only) | 100/100 6 Units / 14 Subtopics | `src/data/courses/alevelSociology.ts` + `sociology/alevel*.ts` (official CIE 9699 PDFs) |
| **A-Level** | Literature in English (`9695`, CIE only) | 100/100 6 Units / 14 Subtopics | `src/data/courses/alevelEnglishLit.ts` + `englishLit/alevel*.ts` (official CIE 9695 PDFs) |
| **A-Level** | Biblical Studies / Divinity (`9484` / `9011`, CIE only) | 100/100 6 Units / 14 Subtopics | `src/data/courses/alevelReligiousStudies.ts` + `religiousStudies/alevel*.ts` (official CIE 9484 PDFs) |

### Verified YouTube Resource Pool & Scripts
- [`docs/yt_verified_pool.json`](./docs/yt_verified_pool.json) holds 1,300+ real YouTube videos collected across educational channels; [`docs/mr_lee_verified_videos.json`](./docs/mr_lee_verified_videos.json) holds 107 HTTP-200 verified `Mr Lee - Business Econ` (`@Mrlee-business-econ`) videos powering 100% of GCSE/IGCSE/A-Level Economics & Business lessons; [`docs/cs_craigndave_verified_videos.json`](./docs/cs_craigndave_verified_videos.json) holds 141 HTTP-200 verified `Craig'n'Dave` (`@craigndave`) videos powering 100% of CIE IGCSE 0478 & A-Level 9618 Computer Science lessons.
- [`scripts/verify_youtube_oembed.mjs`](./scripts/verify_youtube_oembed.mjs) recursively scans `src/data/courses/**/*.ts` and verifies every unique `youtubeId` against YouTube oEmbed (`HTTP 200`).
- [`scripts/audit_study_content.mjs`](./scripts/audit_study_content.mjs) (`npm run audit:content` / `npm run audit:content:write` → `docs/STUDY_CONTENT_REPORT.md`) grades all 8 Economics & Business courses out of 100/100 across 10 strict pedagogical dimensions using the live production grader (`src/utils/grader.ts`).
- [`scripts/audit_cs_content.mjs`](./scripts/audit_cs_content.mjs) (`npm run audit:cs` / `npm run audit:cs:write` → `docs/CS_CONTENT_REPORT.md`) grades CIE-only IGCSE (0478) & A-Level (9618) Computer Science out of 100/100 across 10 strict pedagogical dimensions using the live production grader (`src/utils/grader.ts`).
- [`scripts/audit_all_cie_content.mjs`](./scripts/audit_all_cie_content.mjs) (`npm run audit:cie` / `npm run audit:cie:write` → `docs/CIE_ALL_SUBJECTS_REPORT.md`) grades ALL 27 CIE IGCSE (13) & A-Level (14) courses + 3 Edexcel Maths/Further Maths variants (453 subtopics, 1,824 mark points) out of 100/100 across 10 strict pedagogical dimensions using the live production grader (`src/utils/grader.ts`).

---

## 2. Phase-by-Phase Roadmap (Status & Future Work)

### Phase 1 — Brand Switch to Cognify *(Completed)*
- Updated brand copy, SEO metadata, structured data, and agentic discovery endpoints while keeping `localStorage` persistence backward-compatible with `cognito_clone_v1`.

### Phase 2 — Upgrade Existing IGCSE & A-Level Notes to Full Cognito Intuition Standard *(Completed: 100/100)*
- Upgraded all 13 IGCSE and 14 A-Level courses to 100/100 audit quality with zero synthetic fallbacks (`-syn-`, `-extra-`), zero raw LaTeX, Unicode math normalization in `src/utils/grader.ts`, and 100% live grader pass rate across all 1,824 mark points.

### Phase 3 — Build & Expand All 13 IGCSE Subjects *(Completed: 13/13 Subjects, Zero `pastPapersOnly`)*
- Full IGCSE list (13/13 unlocked, CIE-only except Maths which offers `CIE` + `Edexcel International`): `biology`, `chemistry`, `physics`, `maths`, `business`, `computer-science`, `economics`, `english-language` (14 subs), `english-literature` (14 subs), `geography` (14 subs), `history` (14 subs), `french` (14 subs), `spanish` (14 subs).

### Phase 4 — Build All 14 A-Level Subjects *(Completed: 14/14 Unlocked, Zero `pastPapersOnly`)*
- Full A-Level list (14/14 unlocked, CIE-only except Maths & Further Maths which offer `CIE` + `Edexcel`): `biology`, `chemistry`, `physics`, `maths`, `further-maths` (9231/9FM0), `business`, `computer-science`, `economics`, `psychology`, `geography` (9696), `history` (9489), `sociology` (9699), `english-literature` (9695), `religious-studies` (9484/9011).

### Phase 5 — Types, Subject Icons, Theme CSS, Diagrams & Catalog Gating *(Completed)*
- All 49 bespoke Cognito-style pastel SVG diagrams implemented in `src/components/artwork/Diagrams.tsx` and registered in `src/types/curriculum.ts`.
- Strict CIE-only UI board gating enforced on all IGCSE & A-Level non-Maths subjects; Maths & Further Maths preserve CIE + Edexcel; GCSE remains untouched; legacy non-CIE IGCSE/A-Level URLs continue resolving safely.

### Phase 6 — Full Automated & Visual Verification
- Run `npm run verify:youtube`, `npm run audit:cie -- --strict`, `npm run audit:cs -- --strict`, `npm run audit:content -- --strict`, `npm run audit:learning`, `npm run audit:ui`, and `npm run check` — all must exit `0` with `100/100` scores.

### Phase 7 — Deployment & Remote Hosting *(Shipped on GitHub Pages)*
- Static `dist/` output deployed to GitHub Pages with SPA fallback and prerendered agent routes.

---

## 3. Critical Technical Reference & Guardrails (for Remote Agents)

### Valid `DiagramKind` Union (`src/types/curriculum.ts`)
Only use these 49 registered diagram identifiers unless you also implement and export the new diagram in `src/components/artwork/Diagrams.tsx`:
- `eukaryotic-vs-prokaryotic`, `root-hair-vs-palisade`, `microscope`, `atomic-structure`, `circuit-series-parallel`, `transverse-wave`, `bacterial-cell`, `virus-particle`, `enzyme-lock-key`, `osmosis-membrane`, `mitosis-cycle`, `ionic-covalent-bonding`, `exothermic-endothermic`, `reflex-arc`, `forces-free-body`, `multi-store-memory`, `synaptic-transmission`, `photosynthesis-chloroplast`
- `quadratic-graph`, `right-triangle-trig`, `supply-demand-equilibrium`, `production-possibility-curve`, `cpu-fde-architecture`, `logic-gates-truth`, `tectonic-plate-margins`, `break-even-chart`
- `product-life-cycle`, `business-cycle`, `elasticity-curves`, `ad-as-macro`, `monopoly-market-structure`, `externality-market-failure`
- `tcpip-packet-switching`, `sorting-searching-trace`, `adt-structures`, `database-normalisation-erd`, `compiler-pipeline-os`
- `argand-complex-plane`, `matrix-transformation-2d`, `normal-distribution-bell`, `titration-ph-curve`, `organic-reaction-pathway`, `hydrological-drainage-basin`, `coastal-landforms-processes`, `historical-source-provenance`, `sociological-perspectives-grid`, `narrative-dramatic-arc`, `language-tense-timeline`, `ethical-philosophical-framework`

### Test & Integrity Constraints
- **`src/__tests__/paywallFree.test.tsx`**: Keep zero paywall or `"Upgrade"` prompts across UI and data, and preserve the unique `"White blood cell"` key-term match inside `src/data/courses/biologyAqa.ts` (note how `contentCompleteness.ts` intentionally sanitizes incidental `"white blood cell"` mentions elsewhere unless the term itself is `"White blood cell"`).
- **YouTube Verification Rule**: Every `youtubeId` MUST return HTTP `200` on `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<ID>&format=json`. Never scrape `youtube.com/results` in tight loops (triggers HTTP failures / consent redirects); prefer `docs/yt_verified_pool.json` or YouTube Atom XML feeds (`https://www.youtube.com/feeds/videos.xml?channel_id=...` or `?playlist_id=...`) followed by `node scripts/verify_youtube_oembed.mjs`.
