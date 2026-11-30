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

export const subjects: Subject[] = [
  math,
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
  subjectId: SubjectId;
  subjectName: string;
  topicId: string;
  topicTitle: string;
  snippet: string;
}

export function searchMaterials(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];

  const hits: SearchHit[] = [];
  for (const subject of subjects) {
    for (const topic of subject.topics) {
      const haystack = [
        topic.title,
        topic.summary,
        ...topic.sections.flatMap((s) => [
          s.heading,
          ...s.paragraphs,
          ...(s.bullets ?? []),
          ...(s.formulas?.flatMap((f) => [f.title, ...f.items.map((i) => `${i.name} ${i.value}`)]) ?? []),
        ]),
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(q) && !topic.title.toLowerCase().includes(q)) continue;

      hits.push({
        subjectId: subject.id,
        subjectName: subject.name,
        topicId: topic.id,
        topicTitle: topic.title,
        snippet: topic.summary,
      });
    }
  }
  return hits;
}

export type { Subject, SubjectId, Topic };
