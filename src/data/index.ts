import type { Subject, SubjectId, Topic } from './types';
import { math } from './math';
import { physics } from './physics';
import { chemistry } from './chemistry';
import { biology } from './biology';
import { informatics } from './informatics';
import { russian } from './russian';
import { history } from './history';
import { english } from './english';
import { geography } from './geography';
import { social } from './social';
import { stress } from './stress';
import { descriptive } from './descriptive';
import { economics } from './economics';
import { speech } from './speech';
import { books, getBook, getChapter } from './books';
import type { Book } from './books';
import { extraChapters, speechBooks } from './book-extra';
import { deepenSubjects } from './deepen';
import { longReadsA } from './long-reads-a';
import { longReadsB } from './long-reads-b';
import { growthVolume } from './growth-volume';

for (const book of books) {
  const extra = extraChapters[book.id];
  if (extra) book.chapters.push(...extra);
}
for (const book of speechBooks) {
  if (!books.some((item) => item.id === book.id)) books.push(book);
}
const longReads = [...growthVolume, ...longReadsA, ...longReadsB].filter(
  (book) => !books.some((item) => item.id === book.id),
);
books.unshift(...longReads);

export const subjects: Subject[] = [
  math,
  speech,
  descriptive,
  economics,
  stress,
  physics,
  chemistry,
  biology,
  informatics,
  russian,
  history,
  english,
  geography,
  social,
];

deepenSubjects(subjects);

const GROWTH_TAGS = new Set(['Стресс', 'Спокойствие', 'Речь', 'Саморазвитие']);

export type ShelfId = 'study' | 'growth';

export function bookShelf(book: Book): ShelfId {
  return GROWTH_TAGS.has(book.tag) ? 'growth' : 'study';
}

export function booksOnShelf(shelf: ShelfId): Book[] {
  return books.filter((book) => bookShelf(book) === shelf);
}

export const shelves: { id: ShelfId; title: string; lead: string; path: string }[] = [
  {
    id: 'study',
    title: 'Учёба',
    lead: 'Длинные книги по предметам: математика, начерталка, экономика и остальные курсы.',
    path: '/study',
  },
  {
    id: 'growth',
    title: 'Саморазвитие',
    lead: 'Длинные книги про речь, стресс, внимание и как не теряться.',
    path: '/growth',
  },
];

export function getSubject(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id);
}

export function getTopic(subjectId: string, topicId: string): { subject: Subject; topic: Topic } | undefined {
  const subject = getSubject(subjectId);
  if (!subject) return undefined;
  const topic = subject.topics.find((t) => t.id === topicId);
  if (!topic) return undefined;
  return { subject, topic };
}

export interface SearchHit {
  kind: 'topic' | 'book';
  subjectId?: SubjectId;
  subjectName?: string;
  topicId?: string;
  topicTitle?: string;
  bookId?: string;
  bookTitle?: string;
  snippet: string;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-zа-яё0-9+./⁻⁰¹²³⁴⁵⁶⁷⁸⁹±]+/i)
    .filter(Boolean);
}

function textMatches(text: string, q: string): boolean {
  const lower = text.toLowerCase();
  if (lower === q) return true;
  const words = tokenize(text);
  if (q.length <= 3) return words.some((w) => w === q || w.startsWith(q));
  return lower.includes(q) || words.some((w) => w.startsWith(q));
}

export function searchMaterials(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];

  const hits: SearchHit[] = [];
  for (const subject of subjects) {
    for (const topic of subject.topics) {
      const fields = [
        topic.title,
        topic.summary,
        ...topic.sections.flatMap((s) => [
          s.heading,
          ...s.paragraphs,
          ...(s.bullets ?? []),
          ...(s.formulas?.flatMap((f) => [f.title, ...f.items.map((i) => `${i.name} ${i.value} ${i.note ?? ''}`)]) ?? []),
        ]),
      ];

      if (!fields.some((field) => textMatches(field, q))) continue;

      hits.push({
        kind: 'topic',
        subjectId: subject.id,
        subjectName: subject.name,
        topicId: topic.id,
        topicTitle: topic.title,
        snippet: topic.summary,
      });
    }
  }

  for (const book of books) {
    const fields = [
      book.title,
      book.author,
      book.tag,
      book.blurb,
      ...book.chapters.flatMap((c) => [c.title, ...c.paragraphs]),
    ];
    if (!fields.some((field) => textMatches(field, q))) continue;
    hits.push({
      kind: 'book',
      bookId: book.id,
      bookTitle: book.title,
      snippet: book.blurb,
    });
  }

  return hits;
}

export { books, getBook, getChapter };
export type { Subject, SubjectId, Topic, Book };
