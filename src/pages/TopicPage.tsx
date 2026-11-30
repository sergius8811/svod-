import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getTopic } from '../data';
import { isBookmarked, markOpened, toggleBookmark } from '../lib/progress';
import { Quiz } from '../components/Quiz';

export function TopicPage() {
  const { subjectId, topicId } = useParams();
  const found = getTopic(subjectId ?? '', topicId ?? '');
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    if (!found) return;
    markOpened(found.subject.id, found.topic.id);
    setBookmarked(isBookmarked(found.subject.id, found.topic.id));
  }, [found]);

  if (!found) {
    return (
      <main className="page">
        <h1>Тема не найдена</h1>
        <Link to="/subjects">К каталогу</Link>
      </main>
    );
  }

  const { subject, topic } = found;

  return (
    <main className="page topic-page">
      <header className="page-head" style={{ ['--accent' as string]: subject.accent }}>
        <p className="eyebrow">
          <Link to="/subjects">Предметы</Link> / <Link to={`/subjects/${subject.id}`}>{subject.name}</Link>
        </p>
        <div className="topic-head-row">
          <h1>{topic.title}</h1>
          <button
            type="button"
            className={bookmarked ? 'btn primary compact' : 'btn ghost compact'}
            onClick={() => setBookmarked(toggleBookmark(subject.id, topic.id))}
          >
            {bookmarked ? 'В закладках' : 'В закладки'}
          </button>
        </div>
        <p className="lede">{topic.summary}</p>
      </header>

      <div className="topic-body">
        {topic.sections.map((section) => (
          <section key={section.heading} className="material">
            <h2>{section.heading}</h2>
            {section.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {section.bullets ? (
              <ul>
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
            {section.formulas?.map((block) => (
              <div className="formula-block" key={block.title}>
                <h3>{block.title}</h3>
                <dl>
                  {block.items.map((item) => (
                    <div key={`${item.name}-${item.value}`} className="formula-row">
                      <dt>{item.name}</dt>
                      <dd>
                        <code>{item.value}</code>
                        {item.note ? <span className="note">{item.note}</span> : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </section>
        ))}

        {topic.tips?.length ? (
          <aside className="tips">
            <h2>Подсказки</h2>
            <ul>
              {topic.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </aside>
        ) : null}

        {topic.quiz?.length ? <Quiz subjectId={subject.id} topicId={topic.id} items={topic.quiz} /> : null}
      </div>
    </main>
  );
}
