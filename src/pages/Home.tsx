import { Link } from 'react-router-dom';
import { books, subjects } from '../data';
import { getProgress } from '../lib/progress';
import { useMemo } from 'react';

export function Home() {
  const stats = useMemo(() => {
    const p = getProgress();
    const totalTopics = subjects.reduce((n, s) => n + s.topics.length, 0);
    return {
      subjects: subjects.length,
      topics: totalTopics,
      books: books.length,
      opened: p.opened.length,
      bookmarks: p.bookmarked.length,
      chapters: p.chaptersRead.length,
    };
  }, []);

  return (
    <main>
      <section className="hero">
        <div className="hero-veil" aria-hidden />
        <div className="hero-inner">
          <p className="hero-brand">Свод</p>
          <h1 className="hero-title">Учись с опорой на ясный справочник</h1>
          <p className="hero-lead">
            Предметы на вузовском уровне, стрессоустойчивость и библиотека для чтения — в одном спокойном месте.
          </p>
          <div className="hero-cta">
            <Link className="btn primary" to="/subjects">
              Открыть предметы
            </Link>
            <Link className="btn ghost" to="/library">
              Читать книги
            </Link>
          </div>
        </div>
      </section>

      <section className="section continuum">
        <div className="section-head">
          <h2>Что внутри</h2>
          <p>
            {stats.subjects} разделов · {stats.topics} тем · {stats.books} книг · открыто {stats.opened} ·
            прочитано глав {stats.chapters}
          </p>
        </div>
        <div className="subject-rail">
          {subjects.map((s, i) => (
            <Link
              key={s.id}
              to={`/subjects/${s.id}`}
              className="subject-chip"
              style={{ ['--accent' as string]: s.accent, animationDelay: `${i * 40}ms` }}
            >
              <strong>{s.name}</strong>
              <span>{s.short}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section how">
        <div className="section-head">
          <h2>Библиотека</h2>
          <p>Длинные тексты, которые можно читать главами.</p>
        </div>
        <div className="book-grid home-books">
          {books.slice(0, 4).map((book) => (
            <Link key={book.id} to={`/library/${book.id}`} className="book-card-link">
              <article className="book-card">
                <p className="book-tag">{book.tag}</p>
                <h2>{book.title}</h2>
                <p className="book-meta">
                  {book.author} · ~{book.minutes} мин
                </p>
                <p>{book.blurb}</p>
              </article>
            </Link>
          ))}
        </div>
        <p className="more-link">
          <Link to="/library">Вся библиотека →</Link>
        </p>
      </section>
    </main>
  );
}
