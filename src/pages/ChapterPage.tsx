import { Link, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { getChapter } from '../data';
import { markChapterRead } from '../lib/progress';

export function ChapterPage() {
  const { bookId, chapterId } = useParams();
  const found = getChapter(bookId ?? '', chapterId ?? '');

  useEffect(() => {
    if (!found) return;
    markChapterRead(found.book.id, found.chapter.id);
  }, [found]);

  if (!found) {
    return (
      <main className="page">
        <h1>Глава не найдена</h1>
        <Link to="/library">К библиотеке</Link>
      </main>
    );
  }

  const { book, chapter, index } = found;
  const prev = book.chapters[index - 1];
  const next = book.chapters[index + 1];

  return (
    <main className="page reader">
      <header className="page-head">
        <p className="eyebrow">
          <Link to="/library">Библиотека</Link> / <Link to={`/library/${book.id}`}>{book.title}</Link>
        </p>
        <h1>{chapter.title}</h1>
      </header>
      <article className="reader-body">
        {chapter.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </article>
      <nav className="reader-nav">
        {prev ? (
          <Link className="btn ghost" to={`/library/${book.id}/${prev.id}`}>
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="btn primary" to={`/library/${book.id}/${next.id}`}>
            Далее →
          </Link>
        ) : (
          <Link className="btn primary" to={`/library/${book.id}`}>
            К оглавлению
          </Link>
        )}
      </nav>
    </main>
  );
}
