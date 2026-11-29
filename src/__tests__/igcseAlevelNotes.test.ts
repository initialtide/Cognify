import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import {
  ALL_COURSES,
  ALEVEL_SUBJECTS,
  GCSE_SUBJECTS,
  IGCSE_SUBJECTS,
  getBoardsForQualification,
  getCourseById,
  resolveCourseVariant,
} from '../data/catalog';
import { YOUTUBE_VIDEO_METADATA } from '../data/youtubeVideoMetadata';
import { NotesViewerPage } from '../pages/study/NotesViewerPage';
import { AppProvider } from '../store/AppContext';
import { CourseDefinition, DiagramKind } from '../types/curriculum';

const REQUIRED_IGCSE_COURSE_IDS = [
  'igcse-biology-cie',
  'igcse-chemistry-cie',
  'igcse-physics-cie',
  'igcse-maths-cie',
  'igcse-business-cie',
  'igcse-computer-science-cie',
  'igcse-economics-cie',
  'igcse-english-language-cie',
  'igcse-english-literature-cie',
  'igcse-geography-cie',
  'igcse-history-cie',
  'igcse-french-cie',
  'igcse-spanish-cie',
] as const;

const REQUIRED_ALEVEL_COURSE_IDS = [
  'a-level-biology-aqa',
  'a-level-chemistry-aqa',
  'a-level-physics-aqa',
  'a-level-maths-cie',
  'a-level-maths-edexcel',
  'a-level-further-maths-cie',
  'a-level-further-maths-edexcel',
  'a-level-psychology-cie-core',
  'a-level-business-aqa',
  'a-level-business-cie',
  'a-level-economics-aqa',
  'a-level-economics-cie',
  'a-level-computer-science-cie',
  'a-level-geography-cie',
  'a-level-history-cie',
  'a-level-sociology-cie',
  'a-level-english-literature-cie',
  'a-level-religious-studies-cie',
] as const;

const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

const VALID_DIAGRAM_KINDS = new Set<DiagramKind>([
  'eukaryotic-vs-prokaryotic',
  'root-hair-vs-palisade',
  'microscope',
  'atomic-structure',
  'circuit-series-parallel',
  'transverse-wave',
  'bacterial-cell',
  'virus-particle',
  'enzyme-lock-key',
  'osmosis-membrane',
  'mitosis-cycle',
  'ionic-covalent-bonding',
  'exothermic-endothermic',
  'reflex-arc',
  'forces-free-body',
  'multi-store-memory',
  'synaptic-transmission',
  'photosynthesis-chloroplast',
  'quadratic-graph',
  'right-triangle-trig',
  'supply-demand-equilibrium',
  'production-possibility-curve',
  'cpu-fde-architecture',
  'logic-gates-truth',
  'tectonic-plate-margins',
  'break-even-chart',
  'product-life-cycle',
  'business-cycle',
  'elasticity-curves',
  'ad-as-macro',
  'monopoly-market-structure',
  'externality-market-failure',
  'tcpip-packet-switching',
  'sorting-searching-trace',
  'adt-structures',
  'database-normalisation-erd',
  'compiler-pipeline-os',
  'argand-complex-plane',
  'matrix-transformation-2d',
  'normal-distribution-bell',
  'titration-ph-curve',
  'organic-reaction-pathway',
  'hydrological-drainage-basin',
  'coastal-landforms-processes',
  'historical-source-provenance',
  'sociological-perspectives-grid',
  'narrative-dramatic-arc',
  'language-tense-timeline',
  'ethical-philosophical-framework',
]);

function assertCourseHasCompleteNotes(course: CourseDefinition) {
  const allSubtopics = course.topics.flatMap((t) => t.subtopics);
  expect(allSubtopics.length, `${course.id} should define subtopics`).toBeGreaterThan(0);

  for (const sub of allSubtopics) {
    expect(sub.hasDeepContent, `${course.id}/${sub.id} should have hasDeepContent: true`).toBe(true);

    const lesson = course.notes[sub.id];
    expect(lesson, `Missing course.notes['${sub.id}'] in ${course.id}`).toBeDefined();
    if (!lesson) continue;

    expect(lesson.subtopicId, `${course.id}/${sub.id} subtopicId mismatch`).toBe(sub.id);
    expect(lesson.cards.length, `${course.id}/${sub.id} should have >= 2 note cards`).toBeGreaterThanOrEqual(2);

    const cardIds = new Set<string>();
    for (const card of lesson.cards) {
      expect(card.title.trim().length, `${course.id}/${sub.id}/${card.id} missing title`).toBeGreaterThan(0);
      cardIds.add(card.id);

      const subsectionBullets =
        card.subsections?.reduce((sum, s) => sum + s.bullets.length, 0) ?? 0;
      expect(
        card.bullets.length + subsectionBullets,
        `${course.id}/${sub.id}/${card.id} has no bullet content`
      ).toBeGreaterThan(0);

      if (card.diagram) {
        expect(
          VALID_DIAGRAM_KINDS.has(card.diagram),
          `${course.id}/${sub.id}/${card.id} uses unsupported diagram '${card.diagram}'`
        ).toBe(true);
      }
      for (const subsection of card.subsections ?? []) {
        if (subsection.diagram) {
          expect(
            VALID_DIAGRAM_KINDS.has(subsection.diagram),
            `${course.id}/${sub.id}/${card.id} subsection uses unsupported diagram '${subsection.diagram}'`
          ).toBe(true);
        }
      }
    }

    expect(
      lesson.checklistPoints.length,
      `${course.id}/${sub.id} should have non-empty checklistPoints`
    ).toBeGreaterThan(0);
    for (const point of lesson.checklistPoints) {
      expect(point.trim().length, `${course.id}/${sub.id} empty checklist point`).toBeGreaterThan(0);
    }

    expect(
      lesson.youtubeId,
      `${course.id}/${sub.id} youtubeId '${lesson.youtubeId}' must be 11 valid characters`
    ).toMatch(YOUTUBE_ID_REGEX);

    expect(
      lesson.timestamps.length,
      `${course.id}/${sub.id} should have >= 3 timestamps`
    ).toBeGreaterThanOrEqual(3);

    for (let i = 0; i < lesson.timestamps.length; i++) {
      const ts = lesson.timestamps[i];
      expect(ts.time.trim().length, `${course.id}/${sub.id} timestamp[${i}] missing time`).toBeGreaterThan(0);
      expect(ts.label.trim().length, `${course.id}/${sub.id} timestamp[${i}] missing label`).toBeGreaterThan(0);
      expect(ts.seconds, `${course.id}/${sub.id} timestamp[${i}] seconds must be >= 0`).toBeGreaterThanOrEqual(0);
      if (i > 0) {
        expect(
          ts.seconds,
          `${course.id}/${sub.id} timestamps must have ascending seconds (${lesson.timestamps[i - 1].seconds} -> ${ts.seconds})`
        ).toBeGreaterThan(lesson.timestamps[i - 1].seconds);
      }
      if (ts.cardId) {
        expect(
          cardIds.has(ts.cardId),
          `${course.id}/${sub.id} timestamp[${i}] references unknown cardId '${ts.cardId}'`
        ).toBe(true);
      }
    }
  }
}

describe('IGCSE & A-Level Notes, Videos & Catalog Coverage', () => {
  it('registers all required IGCSE and A-Level courses in ALL_COURSES', () => {
    for (const id of REQUIRED_IGCSE_COURSE_IDS) {
      const course = ALL_COURSES.find((c) => c.id === id);
      expect(course, `Required IGCSE course '${id}' missing from ALL_COURSES`).toBeDefined();
      expect(course?.qualification).toBe('igcse');
      expect(course?.pastPapersOnly).not.toBe(true);
      const officialPdfs = (course?.pastPapers ?? []).filter((p) =>
        Boolean(p.questionPaperUrl?.startsWith('https://www.cambridgeinternational.org/Images/'))
      );
      expect(
        officialPdfs.length,
        `${id} should include official Cambridge International PDF past/specimen papers`
      ).toBeGreaterThanOrEqual(4);
    }

    for (const id of REQUIRED_ALEVEL_COURSE_IDS) {
      const course = ALL_COURSES.find((c) => c.id === id);
      expect(course, `Required A-Level course '${id}' missing from ALL_COURSES`).toBeDefined();
      expect(course?.qualification).toBe('a-level');
      expect(course?.pastPapersOnly).not.toBe(true);
      const officialPdfs = (course?.pastPapers ?? []).filter((p) =>
        Boolean(p.questionPaperUrl?.startsWith('https://www.cambridgeinternational.org/Images/'))
      );
      const minPdfs = id === 'a-level-religious-studies-cie' ? 5 : 6;
      expect(
        officialPdfs.length,
        `${id} should include official Cambridge International PDF past/specimen papers`
      ).toBeGreaterThanOrEqual(minPdfs);
    }
  });

  it('has complete, rich notes, valid YouTube IDs, and >=3 ascending timestamps for EVERY IGCSE subtopic', () => {
    const igcseCourses = ALL_COURSES.filter(
      (c) => c.qualification === 'igcse' && !c.pastPapersOnly
    );
    expect(igcseCourses.length).toBeGreaterThanOrEqual(REQUIRED_IGCSE_COURSE_IDS.length);

    for (const course of igcseCourses) {
      assertCourseHasCompleteNotes(course);
    }
  });

  it('has complete, rich notes, valid YouTube IDs, and >=3 ascending timestamps for EVERY A-Level subtopic', () => {
    const alevelCourses = ALL_COURSES.filter(
      (c) => c.qualification === 'a-level' && !c.pastPapersOnly
    );
    expect(alevelCourses.length).toBeGreaterThanOrEqual(REQUIRED_ALEVEL_COURSE_IDS.length);

    for (const course of alevelCourses) {
      assertCourseHasCompleteNotes(course);
    }
  });

  it('has zero missing subtopic notes across GCSE courses with topics too', () => {
    const gcseCourses = ALL_COURSES.filter(
      (c) => c.qualification === 'gcse' && !c.pastPapersOnly && c.topics.length > 0
    );
    expect(gcseCourses.length).toBeGreaterThan(0);

    for (const course of gcseCourses) {
      assertCourseHasCompleteNotes(course);
    }
  });

  it('preserves IGCSE and A-Level content bundles in resolveCourseVariant and getCourseById', () => {
    const igBio = resolveCourseVariant('igcse', 'biology', 'oxford-aqa', 'Extended');
    expect(igBio.qualification).toBe('igcse');
    expect(igBio.topics[0]?.subtopics[0]?.id).toBe('igbio-1-1');
    expect(getCourseById(igBio.id)?.topics[0]?.subtopics[0]?.id).toBe('igbio-1-1');

    const alPsych = resolveCourseVariant('a-level', 'psychology', 'edexcel', 'A-Level');
    expect(alPsych.qualification).toBe('a-level');
    expect(alPsych.topics[0]?.subtopics[0]?.id.startsWith('al-psy-')).toBe(true);
    expect(getCourseById(alPsych.id)?.topics[0]?.subtopics[0]?.id.startsWith('al-psy-')).toBe(true);

    const alChem = resolveCourseVariant('a-level', 'chemistry', 'ocr-a', 'A-Level');
    expect(alChem.qualification).toBe('a-level');
    expect(alChem.topics[0]?.subtopics[0]?.id.startsWith('al-chem-')).toBe(true);
  });

  it('renders A-Level Psychology notes with embedded video and interactive timestamps', () => {
    const routes = React.createElement(
      Routes,
      null,
      React.createElement(Route, {
        path: '/course/:courseId/notes',
        element: React.createElement(NotesViewerPage),
      }),
      React.createElement(Route, {
        path: '/course/:courseId/notes/:subtopicId',
        element: React.createElement(NotesViewerPage),
      })
    );

    const { container } = render(
      React.createElement(
        AppProvider,
        null,
        React.createElement(
          MemoryRouter,
          { initialEntries: ['/course/a-level-psychology-cie-core/notes'] },
          routes
        )
      )
    );

    // Instant-load Lite Facade renders immediately with zero heavy iframe overhead on mount
    const facadeBtn = container.querySelector('button.cognito-video-facade');
    expect(facadeBtn).toBeInTheDocument();
    expect(container.querySelector('iframe.cognito-video-iframe')).not.toBeInTheDocument();

    // Show timestamps toggle switch is ON by default and clicking a chapter immediately boots youtube-nocookie player at that timestamp
    const toggleSwitch = screen.getByRole('switch', { name: /Show timestamps/i });
    expect(toggleSwitch).toHaveAttribute('aria-checked', 'true');

    const rows = container.querySelectorAll('.cognito-timestamp-row');
    expect(rows.length).toBeGreaterThanOrEqual(3);

    const secondSeekBtn = rows[1].querySelector('button.cognito-timestamp-seek') as HTMLButtonElement;
    expect(secondSeekBtn).toBeTruthy();
    fireEvent.click(secondSeekBtn);
    expect(rows[1]).toHaveAttribute('data-active', 'true');

    // Privacy-enhanced youtube-nocookie iframe mounted with autoplay, iv_load_policy=3 & start time
    const iframe = container.querySelector('iframe.cognito-video-iframe');
    expect(iframe).toBeInTheDocument();
    expect(iframe?.getAttribute('src')).toContain('https://www.youtube-nocookie.com/embed/');
    expect(iframe?.getAttribute('src')).toContain('autoplay=1');
    expect(iframe?.getAttribute('src')).toContain('iv_load_policy=3');
    expect(iframe?.getAttribute('src')).toContain('rel=0');

    // Toggle timestamps off and back on cleanly
    fireEvent.click(toggleSwitch);
    expect(toggleSwitch).toHaveAttribute('aria-checked', 'false');
    expect(container.querySelectorAll('.cognito-timestamp-row').length).toBe(0);
    fireEvent.click(toggleSwitch);
    expect(toggleSwitch).toHaveAttribute('aria-checked', 'true');
    expect(container.querySelectorAll('.cognito-timestamp-row').length).toBeGreaterThanOrEqual(3);
  });

  it('renders IGCSE Biology 1.2 Variety of Living Organisms matching Cognito layout, diagrams, and pills', () => {
    const routes = React.createElement(
      Routes,
      null,
      React.createElement(Route, {
        path: '/course/:courseId/notes/:subtopicId',
        element: React.createElement(NotesViewerPage),
      })
    );

    const { container } = render(
      React.createElement(
        AppProvider,
        null,
        React.createElement(
          MemoryRouter,
          { initialEntries: ['/course/igcse-biology-cie/notes/igbio-1-2'] },
          routes
        )
      )
    );

    expect(screen.getByRole('heading', { name: /1\.2 - Variety of Living Organisms/i })).toBeInTheDocument();
    expect(screen.getAllByText(/Outside your course/i).length).toBe(3);
    expect(screen.getByText(/COMMON MISTAKE/i)).toBeInTheDocument();
    expect(screen.getByText(/KEY TERMS/i)).toBeInTheDocument();
    expect(screen.getByText(/END OF NOTES/i)).toBeInTheDocument();
    expect(screen.getByText(/1\.3 - Species & Naming/i)).toBeInTheDocument();

    // Pastel inline SVG diagrams (bacterial-cell, virus-particle, eukaryotic-vs-prokaryotic)
    const diagrams = container.querySelectorAll('.cognito-diagram-inline svg, svg');
    expect(diagrams.length).toBeGreaterThanOrEqual(3);

    // Interactive glossary pill
    const parasitePill = screen.getByRole('button', { name: /^parasite$/i });
    fireEvent.click(parasitePill);
    expect(screen.getByText(/obtaining resources at the host/i)).toBeInTheDocument();

    // Key terms recall hint disappears as soon as one definition is unblurred
    expect(screen.getByText(/TRY TO RECALL EACH DEFINITION, THEN TAP IT TO CHECK/i)).toBeInTheDocument();
    const firstKeyTermRow = container.querySelector('.key-terms-row') as HTMLElement;
    expect(firstKeyTermRow).toBeTruthy();
    fireEvent.click(firstKeyTermRow);
    expect(screen.queryByText(/TRY TO RECALL EACH DEFINITION, THEN TAP IT TO CHECK/i)).not.toBeInTheDocument();
  });

  it('unlocks GCSE Economics and attributes 100% of Business & Economics lessons to Mr Lee - Business Econ', () => {
    const gcseEconSubject = GCSE_SUBJECTS.find((s) => s.slug === 'economics');
    expect(gcseEconSubject).toBeDefined();
    expect(gcseEconSubject?.pastPapersOnly).not.toBe(true);

    const econBizIds = [
      'igcse-business-cie',
      'igcse-economics-cie',
      'gcse-business-cie-core',
      'gcse-economics-cie-core',
      'a-level-business-aqa',
      'a-level-business-cie',
      'a-level-economics-aqa',
      'a-level-economics-cie',
    ];

    for (const id of econBizIds) {
      const course = getCourseById(id);
      expect(course, `Missing course ${id}`).toBeDefined();
      const subs = course!.topics.flatMap((t) => t.subtopics);
      expect(course!.topics.length, `${id} should cover all 6 units`).toBe(6);
      for (const sub of subs) {
        const lesson = course!.notes[sub.id];
        expect(lesson?.videoChannel, `${id}/${sub.id} should use Mr Lee - Business Econ`).toBe(
          'Mr Lee - Business Econ'
        );
      }
    }

    const alEconEdexcel = resolveCourseVariant('a-level', 'economics', 'edexcel', 'A-Level');
    expect(alEconEdexcel.qualification).toBe('a-level');
    expect(alEconEdexcel.topics[0]?.subtopics[0]?.id.startsWith('al-econ-')).toBe(true);

    const alBusEdexcel = resolveCourseVariant('a-level', 'business', 'edexcel', 'A-Level');
    expect(alBusEdexcel.qualification).toBe('a-level');
    expect(alBusEdexcel.topics[0]?.subtopics[0]?.id.startsWith('al-bus-')).toBe(true);
  });

  it('enforces CIE-only IGCSE (0478) & A-Level (9618) Computer Science with 100% Craig’n’Dave attribution and official PDFs', () => {
    const igCs = getCourseById('igcse-computer-science-cie');
    const alCs = getCourseById('a-level-computer-science-cie');
    expect(igCs).toBeDefined();
    expect(alCs).toBeDefined();

    // CIE-only boards enforced on both IGCSE & A-Level Computer Science
    expect(igCs!.availableBoards).toEqual(['cie']);
    expect(alCs!.availableBoards).toEqual(['cie']);
    const igAlCs = ALL_COURSES.filter(
      (c) => (c.qualification === 'igcse' || c.qualification === 'a-level') && c.subjectSlug === 'computer-science'
    );
    expect(igAlCs.map((c) => c.id).sort()).toEqual([
      'a-level-computer-science-cie',
      'igcse-computer-science-cie',
    ]);

    // Full syllabus coverage: 10 units / 24 chapters on IGCSE 0478; 8 units / 20 chapters on A-Level 9618
    expect(igCs!.topics.length).toBe(10);
    expect(igCs!.topics.flatMap((t) => t.subtopics).length).toBe(24);
    expect(alCs!.topics.length).toBe(8);
    expect(alCs!.topics.flatMap((t) => t.subtopics).length).toBe(20);

    // 100% Craig'n'Dave attribution + unique YouTube IDs per course
    for (const course of [igCs!, alCs!]) {
      const subs = course.topics.flatMap((t) => t.subtopics);
      const ytIds = new Set<string>();
      for (const sub of subs) {
        const lesson = course.notes[sub.id];
        expect(lesson?.videoChannel, `${course.id}/${sub.id} should use Craig'n'Dave`).toBe("Craig'n'Dave");
        if (lesson?.youtubeId) ytIds.add(lesson.youtubeId);
      }
      expect(ytIds.size, `${course.id} should have 100% unique videos`).toBe(subs.length);
    }

    // Official Cambridge 9618 PDFs attached
    const alOfficialPdfs = alCs!.pastPapers.filter((p) =>
      Boolean(p.questionPaperUrl?.startsWith('https://www.cambridgeinternational.org/Images/'))
    );
    expect(alOfficialPdfs.length).toBeGreaterThanOrEqual(7);
  });

  it('enforces CIE-only gating on IGCSE & A-Level except Maths/Further Maths (which keep Edexcel), while leaving GCSE untouched', () => {
    // All 13 IGCSE and 14 A-Level subjects unlocked with zero pastPapersOnly stubs
    expect(IGCSE_SUBJECTS.length).toBe(13);
    expect(IGCSE_SUBJECTS.every((s) => !s.pastPapersOnly)).toBe(true);
    expect(ALEVEL_SUBJECTS.length).toBe(14);
    expect(ALEVEL_SUBJECTS.every((s) => !s.pastPapersOnly)).toBe(true);

    // IGCSE board gating: Maths keeps CIE + Edexcel International; all other 12 subjects are strictly CIE-only
    for (const subj of IGCSE_SUBJECTS) {
      const boards = getBoardsForQualification('igcse', subj.slug).map((b) => b.id);
      if (subj.slug === 'maths') {
        expect(boards, 'IGCSE Maths must offer CIE + Edexcel International').toEqual(['cie', 'edexcel-intl']);
      } else {
        expect(boards, `IGCSE ${subj.slug} must be strictly CIE-only`).toEqual(['cie']);
      }
    }

    // A-Level board gating: Maths & Further Maths keep CIE + Edexcel; all other 12 subjects are strictly CIE-only
    for (const subj of ALEVEL_SUBJECTS) {
      const boards = getBoardsForQualification('a-level', subj.slug).map((b) => b.id);
      if (subj.slug === 'maths' || subj.slug === 'further-maths') {
        expect(boards, `A-Level ${subj.slug} must offer CIE + Edexcel`).toEqual(['cie', 'edexcel']);
      } else {
        expect(boards, `A-Level ${subj.slug} must be strictly CIE-only`).toEqual(['cie']);
      }
    }

    // GCSE remains completely untouched (multi-board UK options intact)
    const gcseBio = GCSE_SUBJECTS.find((s) => s.slug === 'biology')!;
    const gcseBioBoards = getBoardsForQualification('gcse', gcseBio.slug).map((b) => b.id);
    expect(gcseBioBoards).toContain('aqa');
    expect(gcseBioBoards).toContain('edexcel');
    expect(gcseBioBoards.length).toBeGreaterThanOrEqual(4);

    // Legacy non-CIE A-Level course URLs remain safely resolvable
    for (const legacyId of [
      'a-level-biology-aqa',
      'a-level-chemistry-aqa',
      'a-level-physics-aqa',
      'a-level-business-aqa',
      'a-level-economics-aqa',
      'igcse-maths-edexcel-intl',
      'a-level-further-maths-edexcel',
    ]) {
      expect(getCourseById(legacyId), `Legacy course ${legacyId} should remain resolvable`).toBeDefined();
    }
  });

  it('syncs every lesson videoDuration and chapter timestamp accurately to verified YouTube metadata', () => {
    const parseClock = (clock: string): number => {
      const parts = clock.split(':').map((n) => Number.parseInt(n, 10));
      if (parts.length === 2) return parts[0] * 60 + parts[1];
      if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
      return -1;
    };

    const seenSubtopics = new Set<string>();
    let realChapterLessons = 0;

    for (const course of ALL_COURSES) {
      if (course.pastPapersOnly) continue;
      for (const topic of course.topics) {
        for (const sub of topic.subtopics) {
          if (seenSubtopics.has(sub.id)) continue;
          const lesson = course.notes[sub.id];
          if (!lesson) continue;
          seenSubtopics.add(sub.id);

          const meta = YOUTUBE_VIDEO_METADATA[lesson.youtubeId];
          expect(meta, `${course.id}/${sub.id} (${lesson.youtubeId}) missing verified YouTube metadata`).toBeDefined();
          if (!meta) continue;

          // Exact verified video duration
          expect(lesson.videoDuration, `${course.id}/${sub.id} duration mismatch`).toBe(meta.duration);

          // Every timestamp strictly inside [0, durationSeconds) with exact matching clock label
          for (const ts of lesson.timestamps) {
            expect(ts.seconds, `${course.id}/${sub.id} timestamp ${ts.time} >= video duration ${meta.duration}`).toBeLessThan(meta.durationSeconds);
            expect(parseClock(ts.time), `${course.id}/${sub.id} clock '${ts.time}' != ${ts.seconds}s`).toBe(ts.seconds);
          }

          // When YouTube provides >=3 official chapters (and lesson doesn't override with curated outsideCourse flags),
          // timestamps match the real YouTube chapter times & labels 1:1
          if (meta.chapters && meta.chapters.length >= 3 && !lesson.timestamps.some((t) => t.outsideCourse)) {
            realChapterLessons++;
            expect(lesson.timestamps.length, `${course.id}/${sub.id} chapter count mismatch`).toBe(meta.chapters.length);
            meta.chapters.forEach((ch, idx) => {
              expect(lesson.timestamps[idx].seconds).toBe(ch.seconds);
              expect(lesson.timestamps[idx].label).toBe(ch.label);
            });
          }
        }
      }
    }

    expect(seenSubtopics.size).toBeGreaterThanOrEqual(450);
    expect(realChapterLessons).toBeGreaterThanOrEqual(400);
  });
});
