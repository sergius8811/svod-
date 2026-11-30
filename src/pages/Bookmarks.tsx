import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import { getTopic } from '../data';
import { getProgress } from '../lib/progress';

export function Bookmarks() {
  const items = useMemo(() => {
    return getProgress()
      .bookmarked.map((k) => {
        const [subjectId, topicId] = k.split('/');
        return getTopic(subjectId, topicId);
      })
      .filter(Boolean);
  }, []);

  return (
    <main className="page">
      <header className="page-head">
        <p className="eyebrow">Личное</p>
        <h1>Закладки</h1>
        <p className="lede">Темы, которые ты отметил для повторения.</p>
      </header>
      {items.length === 0 ? (
        <p className="empty">Пока пусто. Открой тему и нажми «В закладки».</p>
      ) : (
        <div className="topic-list">
          {items.map((found) =>
            found ? (
              <Link
                key={`${found.subject.id}-${found.topic.id}`}
                to={`/subjects/${found.subject.id}/${found.topic.id}`}
                className="topic-row"
              >
                <div>
                  <p className="eyebrow">{found.subject.name}</p>
                  <h2>{found.topic.title}</h2>
                  <p>{found.topic.summary}</p>
                </div>
                <span className="chev" aria-hidden>
                  →
                </span>
              </Link>
            ) : null,
          )}
        </div>
      )}
    </main>
  );
}
