import { Link, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { getBook } from '../data';
import { isChapterRead, markBookSeen } from '../lib/progress';

export function BookPage() {
  const { bookId } = useParams();
  const book = getBook(bookId ?? '');

  useEffect(() => {
    if (book) markBookSeen(book.id);
  }, [book]);

  if (!book) {
    return (
      <main className="page">
        <h1>Книга не найдена</h1>
        <Link to="/library">К библиотеке</Link>
      </main>
    );
  }

  return (
    <main className="page">
      <header className="page-head">
        <p className="eyebrow">
          <Link to="/library">Библиотека</Link> / {book.tag}
        </p>
        <h1>{book.title}</h1>
        <p className="lede">
          {book.author} · примерно {book.minutes} минут чтения
        </p>
        <p className="lede">{book.blurb}</p>
      </header>
      <div className="topic-list">
        {book.chapters.map((ch, i) => (
          <Link key={ch.id} to={`/library/${book.id}/${ch.id}`} className="topic-row">
            <div>
              <h2>
                {i + 1}. {ch.title}
                {isChapterRead(book.id, ch.id) ? <span className="bookmark-dot" title="Прочитано" /> : null}
              </h2>
              <p>{ch.paragraphs[0]?.slice(0, 140)}…</p>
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
