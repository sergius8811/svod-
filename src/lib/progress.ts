const KEY = 'svod-progress-v1';

export interface ProgressState {
  opened: string[];
  bookmarked: string[];
  quizCorrect: string[];
  chaptersRead: string[];
  booksSeen: string[];
}

function keyOf(subjectId: string, topicId: string) {
  return `${subjectId}/${topicId}`;
}

function chapterKey(bookId: string, chapterId: string) {
  return `${bookId}/${chapterId}`;
}

function read(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { opened: [], bookmarked: [], quizCorrect: [], chaptersRead: [], booksSeen: [] };
    const parsed = JSON.parse(raw) as ProgressState;
    return {
      opened: parsed.opened ?? [],
      bookmarked: parsed.bookmarked ?? [],
      quizCorrect: parsed.quizCorrect ?? [],
      chaptersRead: parsed.chaptersRead ?? [],
      booksSeen: parsed.booksSeen ?? [],
    };
  } catch {
    return { opened: [], bookmarked: [], quizCorrect: [], chaptersRead: [], booksSeen: [] };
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

export function markChapterRead(bookId: string, chapterId: string) {
  const state = read();
  const k = chapterKey(bookId, chapterId);
  let changed = false;
  if (!state.chaptersRead.includes(k)) {
    state.chaptersRead.push(k);
    changed = true;
  }
  if (!state.booksSeen.includes(bookId)) {
    state.booksSeen.push(bookId);
    changed = true;
  }
  if (changed) write(state);
}

export function markBookSeen(bookId: string) {
  const state = read();
  if (!state.booksSeen.includes(bookId)) {
    state.booksSeen.push(bookId);
    write(state);
  }
}

export function isBookSeen(bookId: string) {
  return read().booksSeen.includes(bookId);
}

export function getSeenBookIds() {
  return read().booksSeen;
}

export function isChapterRead(bookId: string, chapterId: string) {
  return read().chaptersRead.includes(chapterKey(bookId, chapterId));
}

export function getBookProgress(bookId: string, total: number) {
  const readCount = read().chaptersRead.filter((k) => k.startsWith(`${bookId}/`)).length;
  return { read: readCount, total };
}

export function getProgress() {
  return read();
}

export function countOpenedForSubject(subjectId: string, topicCount: number) {
  const opened = read().opened.filter((k) => k.startsWith(`${subjectId}/`)).length;
  return { opened, total: topicCount };
}
