import SectionHead from './SectionHead';
import Counter from './Counter';
import { stats, seasons } from '../data';

const maxWins = Math.max(...seasons.map((s) => s.wins));

const Results = () => (
  <section id="results" className="section results">
    <div className="container">
      <SectionHead eyebrow="05 / Results" title="The numbers behind the silver" />

      <ul className="stats">
        {stats.map((s, i) => (
          <li key={s.label} data-reveal style={{ '--d': `${i * 100}ms` }}>
            <strong><Counter value={s.value} suffix={s.suffix} /></strong>
            <span>{s.label}</span>
            <small>{s.note}</small>
          </li>
        ))}
      </ul>

      <div className="chart" data-reveal>
        <div className="chart-head">
          <h3>Grand Prix wins by season</h3>
          <p>Teal bars mark a Constructors’ title.</p>
        </div>
        <ul className="bars">
          {seasons.map((s, i) => (
            <li key={s.year} className={s.pos === 1 ? 'champ' : ''}>
              <span className="bar-value">{s.wins}</span>
              <span
                className="bar"
                style={{ '--r': s.wins / maxWins, '--i': i }}
              />
              <span className="bar-year">{String(s.year).slice(2)}</span>
              <span className="bar-pos">P{s.pos}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Results;
