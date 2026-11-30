import { Link, useParams } from 'react-router-dom';
import { getSubject } from '../data';
import { isBookmarked } from '../lib/progress';

export function SubjectPage() {
  const { subjectId } = useParams();
  const subject = getSubject(subjectId ?? '');

  if (!subject) {
    return (
      <main className="page">
        <h1>Предмет не найден</h1>
        <Link to="/subjects">К каталогу</Link>
      </main>
    );
  }

  return (
    <main className="page">
      <header className="page-head" style={{ ['--accent' as string]: subject.accent }}>
        <p className="eyebrow">
          <Link to="/subjects">Предметы</Link> / {subject.name}
        </p>
        <h1>{subject.name}</h1>
        <p className="lede">{subject.blurb}</p>
      </header>
      <div className="topic-list">
        {subject.topics.map((t) => (
          <Link key={t.id} to={`/subjects/${subject.id}/${t.id}`} className="topic-row">
            <div>
              <h2>
                {t.title}
                {isBookmarked(subject.id, t.id) ? <span className="bookmark-dot" title="В закладках" /> : null}
              </h2>
              <p>{t.summary}</p>
            </div>
            <span className="chev" aria-hidden>
              →
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
