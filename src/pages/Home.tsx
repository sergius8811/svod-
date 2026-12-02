import { Link } from 'react-router-dom';
import { shelves } from '../data';

export function Home() {
  return (
    <main className="home-nav">
      <header className="home-intro">
        <p className="eyebrow">Свод</p>
        <h1>Куда открыть</h1>
      </header>
      <nav className="home-choices" aria-label="Разделы">
        {shelves.map((shelf) => (
          <Link key={shelf.id} to={shelf.path} className="home-choice">
            <strong>{shelf.title}</strong>
            <span>{shelf.lead}</span>
          </Link>
        ))}
        <Link to="/subjects" className="home-choice">
          <strong>Предметы</strong>
          <span>Короткие справочники: формулы, схемы, проверки.</span>
        </Link>
        <Link to="/bookmarks" className="home-choice">
          <strong>Закладки</strong>
          <span>Темы, которые ты отметил.</span>
        </Link>
      </nav>
    </main>
  );
}
