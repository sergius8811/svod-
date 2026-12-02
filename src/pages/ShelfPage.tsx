import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { booksOnShelf, shelves, type ShelfId } from '../data';
import { getSeenBookIds, isChapterRead, markChapterRead } from '../lib/progress';

export function ShelfPage({ shelf }: { shelf: ShelfId }) {
  const meta = shelves.find((item) => item.id === shelf)!;
  const list = useMemo(() => booksOnShelf(shelf), [shelf]);
  const [bookId, setBookId] = useState(list[0]?.id ?? '');
  const book = list.find((item) => item.id === bookId) ?? list[0];
  const [chapterId, setChapterId] = useState(book?.chapters[0]?.id ?? '');
  const chapter = book?.chapters.find((item) => item.id === chapterId) ?? book?.chapters[0];
  const [seen, setSeen] = useState<string[]>(() => getSeenBookIds());

  useEffect(() => {
    const next = booksOnShelf(shelf)[0];
    if (!next) return;
    setBookId(next.id);
    setChapterId(next.chapters[0]?.id ?? '');
  }, [shelf]);

  useEffect(() => {
    if (!book || !chapter) return;
    markChapterRead(book.id, chapter.id);
    setSeen(getSeenBookIds());
  }, [book, chapter]);

  if (!book || !chapter) {
    return (
      <main className="page">
        <h1>{meta.title}</h1>
        <p>В этом разделе пока пусто.</p>
      </main>
    );
  }

  const chapterIndex = book.chapters.findIndex((item) => item.id === chapter.id);
  const next = book.chapters[chapterIndex + 1];
  const words = chapter.paragraphs.join(' ').split(/\s+/).filter(Boolean).length;

  return (
    <main className="shelf">
      <div className="shelf-bar">
        <div className="shelf-books" role="tablist" aria-label={meta.title}>
          {list.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === book.id}
              className={`shelf-chip${item.id === book.id ? ' active' : ''}${seen.includes(item.id) ? ' seen' : ''}`}
              onClick={() => {
                setBookId(item.id);
                setChapterId(item.chapters[0]?.id ?? '');
              }}
            >
              {seen.includes(item.id) ? 'Прочитана · ' : ''}
              {item.title}
            </button>
          ))}
        </div>
        <div className="shelf-chapters" aria-label="Главы">
          {book.chapters.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`chapter-chip${item.id === chapter.id ? ' active' : ''}${isChapterRead(book.id, item.id) ? ' seen' : ''}`}
              onClick={() => setChapterId(item.id)}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>

      <article className="page reader shelf-read">
        <header className="page-head">
          <p className="eyebrow">
            {meta.title} · {book.tag} · глава {chapterIndex + 1} из {book.chapters.length} · около {words} слов
          </p>
          <h1>{chapter.title}</h1>
          <p className="lede">{book.title}</p>
        </header>
        <div className="reader-body">
          {chapter.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <nav className="reader-nav">
          {next ? (
            <button type="button" className="btn primary" onClick={() => setChapterId(next.id)}>
              Дальше: {next.title}
            </button>
          ) : (
            <Link className="btn ghost" to={book.id ? `/library/${book.id}` : meta.path}>
              К оглавлению книги
            </Link>
          )}
        </nav>
      </article>
    </main>
  );
}
