import { Link } from 'react-router-dom';
import { books } from '../data';
import { getBookProgress } from '../lib/progress';

export function Library() {
  return (
    <main className="page">
      <header className="page-head">
        <p className="eyebrow">Чтение</p>
        <h1>Библиотека</h1>
        <p className="lede">
          Книги и длинные конспекты для спокойного чтения. Открывай главы по порядку — прогресс
          сохранится в браузере.
        </p>
      </header>
      <div className="book-grid">
        {books.map((book) => {
          const prog = getBookProgress(book.id, book.chapters.length);
          return (
            <Link key={book.id} to={`/library/${book.id}`} className="book-card-link">
              <article className="book-card">
                <p className="book-tag">{book.tag}</p>
                <h2>{book.title}</h2>
                <p className="book-meta">
                  {book.author} · ~{book.minutes} мин · {prog.read}/{prog.total} глав
                </p>
                <p>{book.blurb}</p>
              </article>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
