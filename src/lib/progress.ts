const KEY = 'svod-progress-v1';

export interface ProgressState {
  opened: string[];
  bookmarked: string[];
  quizCorrect: string[];
}

function keyOf(subjectId: string, topicId: string) {
  return `${subjectId}/${topicId}`;
}

function read(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { opened: [], bookmarked: [], quizCorrect: [] };
    const parsed = JSON.parse(raw) as ProgressState;
    return {
      opened: parsed.opened ?? [],
      bookmarked: parsed.bookmarked ?? [],
      quizCorrect: parsed.quizCorrect ?? [],
    };
  } catch {
    return { opened: [], bookmarked: [], quizCorrect: [] };
  }
}

function write(state: ProgressState) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function markOpened(subjectId: string, topicId: string) {
  const state = read();
  const k = keyOf(subjectId, topicId);
  if (!state.opened.includes(k)) {
    state.opened.push(k);
    write(state);
  }
}

export function toggleBookmark(subjectId: string, topicId: string): boolean {
  const state = read();
  const k = keyOf(subjectId, topicId);
  const i = state.bookmarked.indexOf(k);
  if (i >= 0) state.bookmarked.splice(i, 1);
  else state.bookmarked.push(k);
  write(state);
  return state.bookmarked.includes(k);
}

export function isBookmarked(subjectId: string, topicId: string) {
  return read().bookmarked.includes(keyOf(subjectId, topicId));
}

export function markQuizCorrect(subjectId: string, topicId: string, index: number) {
  const state = read();
  const k = `${keyOf(subjectId, topicId)}#${index}`;
  if (!state.quizCorrect.includes(k)) {
    state.quizCorrect.push(k);
    write(state);
  }
}

export function getProgress() {
  return read();
}

export function countOpenedForSubject(subjectId: string, topicCount: number) {
  const opened = read().opened.filter((k) => k.startsWith(`${subjectId}/`)).length;
  return { opened, total: topicCount };
}
