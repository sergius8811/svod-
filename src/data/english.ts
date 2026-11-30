import type { Subject } from './types';

export const english: Subject = {
  id: 'english',
  name: 'Английский',
  short: 'Грамматика · времена · слова',
  accent: '#2C5F7C',
  blurb: 'Рабочая грамматика и устойчивые конструкции.',
  topics: [
    {
      id: 'tenses',
      title: 'Времена глагола',
      summary: 'Present/Past/Future Simple, Continuous, Perfect — когда что брать.',
      sections: [
        {
          heading: 'Быстрый выбор времени',
          paragraphs: ['Смотрите на маркер времени и на то, важен ли процесс, результат или факт.'],
          bullets: [
            'Present Simple — факты, привычки (usually, every day)',
            'Present Continuous — сейчас / временная ситуация (now, at the moment)',
            'Past Simple — завершённое в прошлом (yesterday, ago)',
            'Present Perfect — связь с настоящим / опыт (already, yet, ever, never)',
            'Future Simple — will для решения/прогноза; be going to для плана/доказательства',
          ],
          formulas: [
            {
              title: 'Схемы',
              items: [
                { name: 'Present Simple', value: 'V / Vₛ; do/does + V' },
                { name: 'Past Simple', value: 'V₂ / did + V' },
                { name: 'Present Perfect', value: 'have/has + V₃' },
                { name: 'Continuous', value: 'be + V-ing' },
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          q: 'I ___ this film before. (Present Perfect)',
          options: ['saw', 'have seen', 'am seeing', 'see'],
          answer: 1,
          explain: 'Опыт без точного времени — Present Perfect: have seen.',
        },
      ],
    },
    {
      id: 'articles-prepositions',
      title: 'Артикли и предлоги',
      summary: 'a/an/the и частые предложные обороты.',
      sections: [
        {
          heading: 'Артикли',
          paragraphs: ['a/an — что-то одно из класса; the — известный/уникальный объект; нулевой — обобщения во мн. ч., имена собственные (с исключениями).'],
        },
        {
          heading: 'Предлоги-минимум',
          paragraphs: ['Учите кусками: время, место, устойчивые глаголы.'],
          bullets: [
            'in 2020, in May; on Monday; at 5 pm',
            'in a room; on the table; at the bus stop',
            'interested in, good at, depend on, listen to',
          ],
        },
      ],
    },
    {
      id: 'vocab',
      title: 'Лексика для учёбы',
      summary: 'Полезные слова и связки для устных ответов и эссе.',
      sections: [
        {
          heading: 'Связки',
          paragraphs: ['Логичные связки повышают балл за организацию текста.'],
          bullets: [
            'however, therefore, although, because',
            'for example, in addition, on the other hand',
            'firstly / finally; in conclusion',
          ],
        },
      ],
      tips: ['Каждое новое слово учите в словосочетании, а не одиночным переводом.'],
    },
  ],
};
