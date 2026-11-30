import { Link } from 'react-router-dom';
import { subjects } from '../data';
import { getProgress } from '../lib/progress';
import { useMemo } from 'react';

export function Home() {
  const stats = useMemo(() => {
    const p = getProgress();
    const totalTopics = subjects.reduce((n, s) => n + s.topics.length, 0);
    return {
      subjects: subjects.length,
      topics: totalTopics,
      opened: p.opened.length,
      bookmarks: p.bookmarked.length,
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
            Предметы, формулы, правила и короткие проверки — всё в одном месте, без лишнего шума.
          </p>
          <div className="hero-cta">
            <Link className="btn primary" to="/subjects">
              Открыть предметы
            </Link>
            <Link className="btn ghost" to="/bookmarks">
              Мои закладки
            </Link>
          </div>
        </div>
      </section>

      <section className="section continuum">
        <div className="section-head">
          <h2>Что внутри</h2>
          <p>
            {stats.subjects} предметов · {stats.topics} тем · открыто {stats.opened} · в закладках{' '}
            {stats.bookmarks}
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
          <h2>Как пользоваться</h2>
          <p>Один маршрут: предмет → тема → справочник → проверка.</p>
        </div>
        <ol className="steps">
          <li>
            <span>01</span>
            Выбери предмет и тему
          </li>
          <li>
            <span>02</span>
            Читай формулы, правила и подсказки
          </li>
          <li>
            <span>03</span>
            Закрепи закладкой и проверь себя квизом
          </li>
        </ol>
      </section>
    </main>
  );
}
