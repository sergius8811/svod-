import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { booksOnShelf, shelves, type ShelfId } from '../data';
import { getSeenBookIds, isChapterRead, markChapterRead } from '../lib/progress';

function chaptersLabel(count: number) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return 'глава';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'главы';
  return 'глав';
}

export function ShelfPage({ shelf }: { shelf: ShelfId }) {
  const meta = shelves.find((item) => item.id === shelf)!;
  const list = useMemo(() => booksOnShelf(shelf), [shelf]);
  const { bookId, chapterId } = useParams();
  const navigate = useNavigate();
  const book = list.find((item) => item.id === bookId);
  const chapter = book?.chapters.find((item) => item.id === chapterId) ?? (chapterId ? undefined : book?.chapters[0]);
  const [seen, setSeen] = useState<string[]>(() => getSeenBookIds());

  function openChapter(nextBookId: string, nextChapterId: string) {
    navigate(`/${shelf}/${nextBookId}/${nextChapterId}`);
  }

  useEffect(() => {
    if (!book || !chapter) return;
    markChapterRead(book.id, chapter.id);
    setSeen(getSeenBookIds());
  }, [book, chapter]);

  useLayoutEffect(() => {
    if (!book || !chapter) {
      window.scrollTo(0, 0);
      return;
    }
    const chapterStart = document.getElementById('chapter-start');
    if (!chapterStart) {
      window.scrollTo(0, 0);
      return;
    }
    const bar = document.querySelector('.shelf-bar');
    const barHeight = bar instanceof HTMLElement ? bar.getBoundingClientRect().height : 0;
    const topbar = document.querySelector('.topbar');
    const topbarHeight = topbar instanceof HTMLElement ? topbar.getBoundingClientRect().height : 0;
    const top = chapterStart.getBoundingClientRect().top + window.scrollY - topbarHeight - barHeight - 12;
    window.scrollTo(0, Math.max(0, top));
  }, [book?.id, chapter?.id]);

  if (!book || !chapter) {
    return (
      <main className="shelf">
        <div className="shelf-bar">
          <div className="shelf-books" role="list" aria-label={meta.title}>
            {list.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`shelf-chip${seen.includes(item.id) ? ' seen' : ''}`}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => openChapter(item.id, item.chapters[0]?.id ?? '')}
              >
                {seen.includes(item.id) ? 'Прочитана · ' : ''}
                {item.title}
              </button>
            ))}
          </div>
        </div>
        <section className="page">
          <header className="page-head">
            <p className="eyebrow">{meta.title}</p>
            <h1>Выбери книгу</h1>
            <p className="lede">{meta.lead}</p>
          </header>
          <div className="topic-list">
            {list.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`topic-row book-pick${seen.includes(item.id) ? ' seen' : ''}`}
                onClick={() => openChapter(item.id, item.chapters[0]?.id ?? '')}
              >
                <div>
                  <h2>
                    {seen.includes(item.id) ? 'Прочитана · ' : ''}
                    {item.title}
                  </h2>
                  <p>{item.blurb}</p>
                </div>
                <span className="subject-meta">
                  {item.chapters.length} {chaptersLabel(item.chapters.length)}
                </span>
              </button>
            ))}
          </div>
        </section>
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
          <button type="button" className="shelf-chip" onMouseDown={(event) => event.preventDefault()} onClick={() => navigate(meta.path)}>
            Все книги
          </button>
          {list.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === book.id}
              className={`shelf-chip${item.id === book.id ? ' active' : ''}${seen.includes(item.id) ? ' seen' : ''}`}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => openChapter(item.id, item.chapters[0]?.id ?? '')}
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
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => openChapter(book.id, item.id)}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>

      <article className="page reader shelf-read" id="chapter-start">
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
            <button type="button" className="btn primary" onMouseDown={(event) => event.preventDefault()} onClick={() => openChapter(book.id, next.id)}>
              Дальше: {next.title}
            </button>
          ) : (
            <Link className="btn ghost" to={meta.path}>
              К списку книг
            </Link>
          )}
        </nav>
      </article>
    </main>
  );
}
