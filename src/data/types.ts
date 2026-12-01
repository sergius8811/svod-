export type SubjectId =
  | 'math'
  | 'physics'
  | 'chemistry'
  | 'biology'
  | 'informatics'
  | 'russian'
  | 'history'
  | 'english'
  | 'geography'
  | 'social'
  | 'stress'
  | 'descriptive'
  | 'economics'
  | 'speech';

export interface FormulaBlock {
  title: string;
  items: { name: string; value: string; note?: string }[];
}

export interface Topic {
  id: string;
  title: string;
  summary: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    formulas?: FormulaBlock[];
  }[];
  tips?: string[];
  quiz?: { q: string; options: string[]; answer: number; explain: string }[];
}

export interface Subject {
  id: SubjectId;
  name: string;
  short: string;
  accent: string;
  blurb: string;
  topics: Topic[];
}
