import { Link, useSearchParams } from 'react-router-dom';
import { searchMaterials } from '../data';

export function SearchPage() {
  const [params] = useSearchParams();
  const q = params.get('q') ?? '';
  const hits = searchMaterials(q);

  return (
    <main className="page">
      <header className="page-head">
        <p className="eyebrow">Поиск</p>
        <h1>{q ? `Результаты: «${q}»` : 'Поиск'}</h1>
        <p className="lede">
          {q ? `${hits.length} совпадений по темам и книгам` : 'Введите запрос в поле сверху'}
        </p>
      </header>
      <div className="topic-list">
        {hits.map((h) =>
          h.kind === 'book' ? (
            <Link key={`book-${h.bookId}`} to={`/library/${h.bookId}`} className="topic-row">
              <div>
                <p className="eyebrow">Книга</p>
                <h2>{h.bookTitle}</h2>
                <p>{h.snippet}</p>
              </div>
              <span className="chev" aria-hidden>
                →
              </span>
            </Link>
          ) : (
            <Link
              key={`topic-${h.subjectId}-${h.topicId}`}
              to={`/subjects/${h.subjectId}/${h.topicId}`}
              className="topic-row"
            >
              <div>
                <p className="eyebrow">{h.subjectName}</p>
                <h2>{h.topicTitle}</h2>
                <p>{h.snippet}</p>
              </div>
              <span className="chev" aria-hidden>
                →
              </span>
            </Link>
          ),
        )}
      </div>
    </main>
  );
}
