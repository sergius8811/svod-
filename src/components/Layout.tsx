import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useState, type FormEvent } from 'react';

export function Layout() {
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  function onSearch(e: FormEvent) {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    navigate(`/search?q=${encodeURIComponent(query)}`);
  }

  return (
    <div className="shell">
      <header className="topbar">
        <Link to="/" className="brand-mark" aria-label="Свод — на главную">
          <span className="brand-glyph" aria-hidden />
          <span className="brand-word">Свод</span>
        </Link>
        <nav className="nav">
          <NavLink to="/study" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Учёба
          </NavLink>
          <NavLink to="/growth" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Саморазвитие
          </NavLink>
          <NavLink to="/subjects" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Предметы
          </NavLink>
          <NavLink to="/bookmarks" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Закладки
          </NavLink>
        </nav>
        <form className="search" onSubmit={onSearch}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Найти в справочниках…"
            aria-label="Поиск"
          />
          <button type="submit">Искать</button>
        </form>
      </header>
      <Outlet />
      <footer className="footer">
        <p>Свод — личный учебный справочник. Прогресс и закладки хранятся в этом браузере.</p>
      </footer>
    </div>
  );
}
