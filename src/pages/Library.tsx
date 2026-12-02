import { Link } from 'react-router-dom';
import { shelves } from '../data';

export function Library() {
  return (
    <main className="home-nav">
      <header className="home-intro">
        <p className="eyebrow">Книги</p>
        <h1>Два раздела</h1>
      </header>
      <nav className="home-choices" aria-label="Разделы книг">
        {shelves.map((shelf) => (
          <Link key={shelf.id} to={shelf.path} className="home-choice">
            <strong>{shelf.title}</strong>
            <span>{shelf.lead}</span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
