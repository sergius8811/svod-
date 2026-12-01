import type { Subject } from './types';

export const english: Subject = {
  id: 'english',
  name: 'Английский',
  short: 'Вуз · academic English',
  accent: '#2C5F7C',
  blurb: 'Академический английский: грамматика advanced, дискурс, чтение статей и письмо.',
  topics: [
    {
      id: 'grammar-adv',
      title: 'Advanced grammar',
      summary: 'Aspect, modality, conditionals, reporting, articles in academic use.',
      sections: [
        {
          heading: 'Тонкие различия',
          paragraphs: [
            'Present Perfect vs Past Simple — связь с настоящим vs закрытое прошлое. Continuous подчёркивает процесс/временность. Perfect Continuous — длительность до точки отсчёта.',
          ],
          formulas: [
            {
              title: 'Схемы',
              items: [
                { name: 'Mixed conditionals', value: 'If + past perfect, would + V (и наоборот по смыслу)' },
                { name: 'Modality', value: 'must/might/can’t have + V3 для выводов о прошлом' },
                { name: 'Passive', value: 'be + V3; в academic часто для фокуса на процессе' },
              ],
            },
          ],
          bullets: [
            'Article use: generic plural без the; the для уникального/известного референта',
            'Relative clauses: defining vs non-defining (запятые!)',
            'Nominalisation: investigate → investigation — стиль статей',
          ],
        },
      ],
      quiz: [
        {
          q: 'The results ___ yet. (academic)',
          options: ['wasn’t published', 'haven’t been published', 'aren’t publishing', 'hadn’t publish'],
          answer: 1,
          explain: 'Present Perfect Passive + yet — типичный академический шаблон.',
        },
      ],
    },
    {
      id: 'academic-vocab',
      title: 'Academic vocabulary & discourse',
      summary: 'Hedging, linking, stance, collocations.',
      sections: [
        {
          heading: 'Как звучит наука по-английски',
          paragraphs: [
            'Hedging смягчает утверждения: may, suggest, appear to. Stance показывает позицию автора. Логические связки строят аргумент.',
          ],
          bullets: [
            'however, therefore, whereas, in contrast, consequently',
            'This paper argues / examines / provides evidence that…',
            'Collocations: conduct research, draw a conclusion, raise a question',
          ],
        },
      ],
    },
    {
      id: 'reading-listening',
      title: 'Чтение статей и лекций',
      summary: 'Скан, структура IMRaD, конспект.',
      sections: [
        {
          heading: 'Стратегии',
          paragraphs: [
            'Сначала abstract, headings, figures — потом детали. IMRaD: Introduction, Methods, Results, Discussion. В лекции ловите сигналы: “the key point is…”.',
          ],
        },
      ],
    },
    {
      id: 'writing-speaking',
      title: 'Academic writing & presentations',
      summary: 'Эссе, lit review, слайды без чтения с листа.',
      sections: [
        {
          heading: 'Письмо и речь',
          paragraphs: [
            'Параграф = claim + evidence + explanation. Lit review группирует источники по идеям, не по «один за другим». На презентации — один месседж на слайд.',
          ],
        },
      ],
      tips: ['Черновик → правка логики → правка языка. Не всё сразу.'],
    },
    {
      id: 'exam-uni',
      title: 'University exams & IELTS academic skills',
      summary: 'Описание графика, эссе opinion/discussion, устный монолог.',
      sections: [
        {
          heading: 'Экзаменационные жанры',
          paragraphs: [
            'Task 1 (график): overview + key comparisons, без пересказа каждой точки. Task 2: позиция, аргументы, пример, вывод. В speaking важны связность и развитие идеи, а не идеальный акцент.',
          ],
          bullets: [
            'Paraphrase вопроса в introduction',
            'Topic sentence в каждом body-параграфе',
            'Signposting: firstly, another point, overall',
          ],
        },
      ],
    },
  ],
};
