import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { getCourseById } from '../data/catalog';
import { CourseWorkspacePage } from '../pages/CourseWorkspacePage';
import {
  findRelevantTimestampForQuestion,
  LessonPlayerPage,
} from '../pages/study/LessonPlayerPage';
import { NotesViewerPage } from '../pages/study/NotesViewerPage';
import { AppProvider, computeLessonSubtopicProgress, STORAGE_KEY } from '../store/AppContext';

beforeEach(() => {
  localStorage.clear();
});

describe('Distinct Cognito Lessons vs Notes Experiences', () => {
  it('routes Lessons tab subtopics to /lesson/:subtopicId and Notes tab subtopics to /notes/:subtopicId on IGCSE Maths & IGCSE Biology', () => {
    const { unmount } = render(
      <AppProvider>
        <MemoryRouter initialEntries={['/course/igcse-maths-cie']}>
          <Routes>
            <Route path="/course/:courseId" element={<CourseWorkspacePage />} />
            <Route path="/course/:courseId/:tab" element={<CourseWorkspacePage />} />
          </Routes>
        </MemoryRouter>
      </AppProvider>
    );

    // Maths lands on Lessons by default and links to /lesson/
    const lessonsTab = screen.getByRole('tab', { name: /^Lessons$/i });
    const notesTab = screen.getByRole('tab', { name: /^Notes$/i });
    expect(lessonsTab).toHaveAttribute('aria-selected', 'true');
    expect(notesTab).toHaveAttribute('aria-selected', 'false');

    const firstLessonLink = document.querySelector('a.workspace-subtopic-cell') as HTMLAnchorElement;
    expect(firstLessonLink).toBeTruthy();
    expect(firstLessonLink.getAttribute('href')).toContain('/course/igcse-maths-cie/lesson/');

    // Switching to Notes tab routes subtopics to /notes/
    fireEvent.click(notesTab);
    expect(screen.getByRole('tab', { name: /^Notes$/i })).toHaveAttribute('aria-selected', 'true');
    const firstNoteLink = document.querySelector('a.workspace-subtopic-cell') as HTMLAnchorElement;
    expect(firstNoteLink.getAttribute('href')).toContain('/course/igcse-maths-cie/notes/');

    unmount();

    // Sciences (IGCSE Biology) land on Notes by default and also expose Lessons tab
    render(
      <AppProvider>
        <MemoryRouter initialEntries={['/course/igcse-biology-cie']}>
          <Routes>
            <Route path="/course/:courseId" element={<CourseWorkspacePage />} />
            <Route path="/course/:courseId/:tab" element={<CourseWorkspacePage />} />
          </Routes>
        </MemoryRouter>
      </AppProvider>
    );

    expect(screen.getByRole('tab', { name: /^Notes$/i })).toHaveAttribute('aria-selected', 'true');
    const bioNoteLink = document.querySelector('a.workspace-subtopic-cell') as HTMLAnchorElement;
    expect(bioNoteLink.getAttribute('href')).toContain('/course/igcse-biology-cie/notes/');

    fireEvent.click(screen.getByRole('tab', { name: /^Lessons$/i }));
    const bioLessonLink = document.querySelector('a.workspace-subtopic-cell') as HTMLAnchorElement;
    expect(bioLessonLink.getAttribute('href')).toContain('/course/igcse-biology-cie/lesson/');
  });

  it('renders LessonPlayerPage as real Cognito progressive card stream (Step 1 Video -> Continue -> Question cards + full-bleed feedback + Browse mode), and switches cleanly to Notes', () => {
    const course = getCourseById('igcse-maths-cie')!;
    const firstSub = course.topics[0].subtopics[0];
    const subQs = course.quizzes.filter((q) => q.subtopicId === firstSub.id);

    const { container } = render(
      <AppProvider>
        <MemoryRouter initialEntries={[`/course/${course.id}/lesson/${firstSub.id}`]}>
          <Routes>
            <Route path="/course/:courseId/lesson/:subtopicId" element={<LessonPlayerPage />} />
            <Route path="/course/:courseId/notes/:subtopicId" element={<NotesViewerPage />} />
          </Routes>
        </MemoryRouter>
      </AppProvider>
    );

    // Step 1: Instant-load Lite Video Facade + Continue button, NO Notes reading wall, NO question cards revealed yet
    const facadeBtn = container.querySelector('button.cognito-video-facade') as HTMLButtonElement;
    expect(facadeBtn).toBeInTheDocument();
    expect(container.querySelector('iframe.cognito-video-iframe')).not.toBeInTheDocument();
    expect(screen.queryByText(/END OF NOTES/i)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/^Contents$/i)).not.toBeInTheDocument();
    expect(screen.queryByText(`2 of ${1 + subQs.length}`)).not.toBeInTheDocument();

    // Clicking Play on the facade immediately mounts privacy-enhanced youtube-nocookie iframe + marks video watched (+5 XP)
    fireEvent.click(facadeBtn);
    const ytFrame = container.querySelector('iframe.cognito-video-iframe');
    expect(ytFrame).toBeInTheDocument();
    expect(ytFrame?.getAttribute('src')).toContain('https://www.youtube-nocookie.com/embed/');
    expect(ytFrame?.getAttribute('src')).toContain('autoplay=1');

    // Clicking Continue on Video card hides Continue and reveals Step 2 card!
    const videoContinueBtn = screen.getByRole('button', { name: /Continue to next card/i });
    fireEvent.click(videoContinueBtn);

    expect(screen.getByText(/\+5 XP/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Continue to next card/i })).not.toBeInTheDocument();
    if (subQs.length > 0) {
      expect(screen.getByText(`2 of ${1 + subQs.length}`)).toBeInTheDocument();
    }

    const raw = localStorage.getItem(STORAGE_KEY);
    expect(raw).toBeTruthy();
    const persisted = JSON.parse(raw as string);
    expect(persisted.profiles[0].progressByCourse[course.id]?.watchedLessonIds).toContain(
      firstSub.id
    );

    // Answer the first MCQ choice on Card 2 -> Check enables -> full-bleed feedback footer + Continue appears!
    const firstChoice = container.querySelector('.cl-choice-btn') as HTMLButtonElement | null;
    if (firstChoice) {
      fireEvent.click(firstChoice);
      const checkBtn = screen.getByRole('button', { name: /^Check$/i });
      expect(checkBtn).toBeEnabled();
      fireEvent.click(checkBtn);
      expect(screen.getByRole('button', { name: /Continue|Finish lesson/i })).toBeInTheDocument();
    }

    // Toggling Browse mode reveals the Lesson Overview card + all steps + Quick lesson recap
    const browseSwitch = screen.getByRole('switch', { name: /Toggle browse mode/i });
    fireEvent.click(browseSwitch);
    expect(screen.getByLabelText(/Lesson overview/i)).toBeInTheDocument();
    expect(screen.getByText(`1 of ${1 + subQs.length}`)).toBeInTheDocument();
    const recapBtn = screen.getByRole('button', { name: /Quick lesson recap/i });
    expect(recapBtn).toHaveAttribute('aria-expanded', 'false');

    // StudyTopBar exposes BOTH Lesson and Notes distinctly
    const switcherBtn = container.querySelector('.sp-topbar__switcher-btn') as HTMLButtonElement;
    fireEvent.click(switcherBtn);
    expect(screen.getByRole('button', { name: /^Lesson$/i })).toHaveAttribute('aria-current', 'page');
    const notesActivityBtn = screen.getByRole('button', { name: /^Notes$/i });
    expect(notesActivityBtn).toBeInTheDocument();

    // Switching to Notes renders the structured Notes reader (CONTENTS + END OF NOTES)
    fireEvent.click(notesActivityBtn);
    expect(screen.getByLabelText(/^Contents$/i)).toBeInTheDocument();
    expect(screen.getByText(/END OF NOTES/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Interactive video lesson/i })).toBeInTheDocument();
  });

  it('computes Lesson progress distinctly from Notes progress with multi-tone green/rose/blue breakdown via computeLessonSubtopicProgress', () => {
    const course = getCourseById('a-level-biology-aqa')!;
    const subId = course.topics[0].subtopics[0].id;
    const subQs = course.quizzes.filter((q) => q.subtopicId === subId);
    expect(subQs.length).toBeGreaterThan(0);

    // Notes read alone does NOT mark Lesson complete
    const notesOnly = computeLessonSubtopicProgress(course, subId, {
      readNoteIds: [subId],
      watchedLessonIds: [],
      checkedPointsBySubtopic: {},
      questionAttempts: {},
      flashcardConfidence: {},
      examPartScores: {},
    });
    expect(notesOnly.percent).toBe(0);
    expect(notesOnly.completed).toBe(false);

    // Watching video gives 25% lesson progress (videoPct = 25)
    const watchedOnly = computeLessonSubtopicProgress(course, subId, {
      readNoteIds: [],
      watchedLessonIds: [subId],
      checkedPointsBySubtopic: {},
      questionAttempts: {},
      flashcardConfidence: {},
      examPartScores: {},
    });
    expect(watchedOnly.percent).toBe(25);
    expect(watchedOnly.videoPct).toBe(25);
    expect(watchedOnly.watched).toBe(true);
    expect(watchedOnly.completed).toBe(false);

    // Watching video + answering all subtopic questions gives 100% completed (75% green + 25% blue)
    const attempts = Object.fromEntries(
      subQs.map((q) => [
        q.id,
        {
          answered: true,
          correct: true,
          earnedMarks: q.marks,
          maxMarks: q.marks,
          lastAnsweredAt: new Date().toISOString(),
        },
      ])
    );
    const fullLesson = computeLessonSubtopicProgress(course, subId, {
      readNoteIds: [],
      watchedLessonIds: [subId],
      checkedPointsBySubtopic: {},
      questionAttempts: attempts,
      flashcardConfidence: {},
      examPartScores: {},
    });
    expect(fullLesson.percent).toBe(100);
    expect(fullLesson.correctPct).toBe(75);
    expect(fullLesson.incorrectPct).toBe(0);
    expect(fullLesson.videoPct).toBe(25);
    expect(fullLesson.completed).toBe(true);
    expect(fullLesson.scorePercent).toBe(100);
  });

  it('opens the Cognito Lesson Preview Modal (objectives, Steps, Est. time, stepper, Start lesson) and embeds official Cambridge PDFs in Past Papers', () => {
    render(
      <AppProvider>
        <MemoryRouter initialEntries={['/course/igcse-maths-cie/lessons']}>
          <Routes>
            <Route path="/course/:courseId/:tab" element={<CourseWorkspacePage />} />
            <Route path="/course/:courseId/lesson/:subtopicId" element={<LessonPlayerPage />} />
          </Routes>
        </MemoryRouter>
      </AppProvider>
    );

    // Click first lesson subtopic -> opens Cognito Lesson Preview Modal
    const firstLessonLink = document.querySelector('a.workspace-subtopic-cell') as HTMLAnchorElement;
    expect(firstLessonLink).toBeTruthy();
    fireEvent.click(firstLessonLink);

    expect(screen.getByText(/^Steps$/i)).toBeInTheDocument();
    expect(screen.getByText(/^Est\. time$/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Start lesson/i })).toBeInTheDocument();

    // Step to next lesson inside preview modal
    fireEvent.click(screen.getByRole('button', { name: /Next lesson/i }));
    expect(screen.getByText('1.2')).toBeInTheDocument();

    // Close preview modal and switch to Past Papers tab -> official Cambridge PDFs shown!
    fireEvent.click(screen.getAllByRole('button', { name: /Close modal/i })[0]);
    fireEvent.click(screen.getByRole('tab', { name: /^Past Papers$/i }));

    expect(
      screen.getByText(/Official Cambridge International Papers & Specimen Exams/i)
    ).toBeInTheDocument();
    expect(screen.getAllByText(/OFFICIAL PDF/i).length).toBeGreaterThanOrEqual(4);

    // Open first official Cambridge paper -> real PDF iframe + live Exam Timer + direct PDF link
    const paperButtons = screen.getAllByRole('button', { name: /^Paper$/i });
    fireEvent.click(paperButtons[0]);
    const pdfFrame = document.querySelector('iframe.cognito-pdf-frame') as HTMLIFrameElement;
    expect(pdfFrame).toBeTruthy();
    expect(pdfFrame.getAttribute('src')).toContain('https://www.cambridgeinternational.org/Images/');
    expect(screen.getByRole('button', { name: /Start timer/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open PDF in new tab/i })).toHaveAttribute(
      'href',
      expect.stringContaining('https://www.cambridgeinternational.org/Images/')
    );
  });

  it('shows interactive video timestamps, chapter scrubber, Read note links, and Question Card Watch/Re-watch chapter jumps in Lesson Focus Mode', () => {
    const course = getCourseById('a-level-biology-aqa')!;
    const note = course.notes['al-bio-1-2']!;
    expect(note.timestamps.length).toBeGreaterThanOrEqual(3);

    const { container } = render(
      <AppProvider>
        <MemoryRouter initialEntries={['/course/a-level-biology-aqa/lesson/al-bio-1-2']}>
          <Routes>
            <Route path="/course/:courseId/lesson/:subtopicId" element={<LessonPlayerPage />} />
            <Route path="/course/:courseId/notes/:subtopicId" element={<NotesViewerPage />} />
          </Routes>
        </MemoryRouter>
      </AppProvider>
    );

    // Focus Mode Step 1 immediately renders the chapter timeline scrubber + expanded timestamps list
    const scrubber = screen.getByRole('group', { name: /Video chapter timeline/i });
    expect(scrubber).toBeInTheDocument();
    expect(within(scrubber).getAllByRole('button').length).toBe(note.timestamps.length);
    const timestampsList = screen.getByRole('list', { name: /Video chapter timestamps/i });
    expect(timestampsList).toBeInTheDocument();
    expect(screen.getByRole('switch', { name: /Show timestamps/i })).toHaveAttribute(
      'aria-checked',
      'true'
    );

    // Clicking the second chapter timestamp mounts the youtube-nocookie iframe starting at that exact second!
    const secondChapter = note.timestamps[1];
    const seekBtn = within(timestampsList).getByRole('button', {
      name: new RegExp(`${secondChapter.time}.*${secondChapter.label.slice(0, 12)}`, 'i'),
    });
    fireEvent.click(seekBtn);

    const ytFrame = container.querySelector('iframe.cognito-video-iframe');
    expect(ytFrame).toBeInTheDocument();
    expect(ytFrame?.getAttribute('src')).toContain(`start=${secondChapter.seconds}`);
    expect(ytFrame?.getAttribute('src')).toContain('autoplay=1');
    expect(within(scrubber).getAllByRole('button')[1]).toHaveAttribute('aria-pressed', 'true');

    // Lesson timestamp rows link cleanly to the matching Note card (/notes/:subtopicId#cardId)
    const readNoteLinks = screen.getAllByRole('link', { name: /Read note/i });
    expect(readNoteLinks.length).toBeGreaterThanOrEqual(2);
    expect(readNoteLinks[0].getAttribute('href')).toContain(
      '/course/a-level-biology-aqa/notes/al-bio-1-2#'
    );

    // Advance to Step 2 question -> open Hint -> Watch chapter chip appears; check answer -> Re-watch chapter chip appears!
    fireEvent.click(screen.getByRole('button', { name: /Continue to next card/i }));
    fireEvent.click(screen.getByRole('button', { name: /Get hint/i }));
    const watchChip = screen.getByRole('button', { name: /Watch \d+:\d+ ·/i });
    expect(watchChip).toBeInTheDocument();

    const choiceBtns = Array.from(
      container.querySelectorAll<HTMLButtonElement>('.cl-choice-btn')
    );
    if (choiceBtns.length > 0) {
      fireEvent.click(choiceBtns[0]);
      if (choiceBtns[0].getAttribute('role') === 'checkbox' && choiceBtns[1]) {
        fireEvent.click(choiceBtns[1]);
      }
      fireEvent.click(screen.getByRole('button', { name: /^Check$/i }));
      const rewatchChip = screen.getByRole('button', { name: /Re-watch \d+:\d+ ·/i });
      expect(rewatchChip).toBeInTheDocument();
      fireEvent.click(rewatchChip);
    }

    // Pure chapter matcher resolves keyword-matching chapters accurately
    const sampleQ = course.quizzes.find((q) => q.subtopicId === 'al-bio-1-2')!;
    const matched = findRelevantTimestampForQuestion(sampleQ, 0, 5, note.timestamps, note.cards);
    expect(matched).toBeTruthy();
    expect(note.timestamps).toContain(matched);
  });

  it('seeks reliably on repeated timestamp clicks via YouTube postMessage bridge AND falls back to exact start= reload if bridge is unresponsive', async () => {
    const course = getCourseById('a-level-further-maths-cie')!;
    const note = course.notes['al-fm-1-1']!;
    // Bicen Maths DceAxYhtXXc real official YouTube chapters: 0:00, 10:12 (612s), 18:24 (1104s)
    expect(note.videoDuration).toBe('21:28');
    expect(note.timestamps.map((t) => t.seconds)).toEqual([0, 612, 1104]);

    const { container } = render(
      <AppProvider>
        <MemoryRouter initialEntries={['/course/a-level-further-maths-cie/notes/al-fm-1-1']}>
          <Routes>
            <Route path="/course/:courseId/notes/:subtopicId" element={<NotesViewerPage />} />
          </Routes>
        </MemoryRouter>
      </AppProvider>
    );

    const rows = container.querySelectorAll('.cognito-timestamp-row');
    expect(rows.length).toBe(3);

    // 1. First click activates iframe starting at exact 612s (10:12)
    fireEvent.click(rows[1].querySelector('button.cognito-timestamp-seek')!);
    const iframe1 = container.querySelector('iframe.cognito-video-iframe') as HTMLIFrameElement;
    expect(iframe1).toBeInTheDocument();
    expect(iframe1.getAttribute('src')).toContain('start=612');

    // 2. Second click BEFORE bridge reports ready -> after 500ms fallback, iframe reloads cleanly at start=1104!
    fireEvent.click(rows[2].querySelector('button.cognito-timestamp-seek')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 560));
    });

    const iframe2 = container.querySelector('iframe.cognito-video-iframe') as HTMLIFrameElement;
    expect(iframe2).toBeInTheDocument();
    expect(iframe2.getAttribute('src')).toContain('start=1104');
    expect(rows[2]).toHaveAttribute('data-active', 'true');

    // 3. Simulate YouTube postMessage initialDelivery/infoDelivery marking bridge ready & updating live chapter
    const posted: string[] = [];
    const mockWin = {
      postMessage: (data: string) => {
        posted.push(data);
      },
    } as unknown as Window;
    Object.defineProperty(iframe2, 'contentWindow', { value: mockWin, configurable: true });

    act(() => {
      window.dispatchEvent(
        new MessageEvent('message', {
          origin: 'https://www.youtube-nocookie.com',
          source: mockWin,
          data: JSON.stringify({ event: 'infoDelivery', info: { currentTime: 615, playerState: 1, duration: 1288 } }),
        })
      );
    });

    // Subsequent click while bridge is ready sends instant postMessage seekTo without destroying iframe
    fireEvent.click(rows[1].querySelector('button.cognito-timestamp-seek')!);
    expect(posted.some((p) => p.includes('"func":"seekTo"') && p.includes('[612,true]'))).toBe(true);
    expect(posted.some((p) => p.includes('"func":"playVideo"'))).toBe(true);
  });
});
