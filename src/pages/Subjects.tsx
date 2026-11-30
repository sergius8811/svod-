import { Link } from 'react-router-dom';
import { subjects } from '../data';
import { countOpenedForSubject } from '../lib/progress';

export function Subjects() {
  return (
    <main className="page">
      <header className="page-head">
        <p className="eyebrow">Каталог</p>
        <h1>Предметы</h1>
        <p className="lede">Справочные материалы по школьному и базовому курсу.</p>
      </header>
      <div className="subject-list">
        {subjects.map((s) => {
          const prog = countOpenedForSubject(s.id, s.topics.length);
          return (
            <Link key={s.id} to={`/subjects/${s.id}`} className="subject-row" style={{ ['--accent' as string]: s.accent }}>
              <div>
                <h2>{s.name}</h2>
                <p>{s.blurb}</p>
              </div>
              <div className="subject-meta">
                <span>{s.topics.length} тем</span>
                <span>
                  изучено {prog.opened}/{prog.total}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
