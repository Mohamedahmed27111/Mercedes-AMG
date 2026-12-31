import SectionHead from './SectionHead';
import { timeline } from '../data';

const History = () => (
  <section id="history" className="section history">
    <div className="container">
      <SectionHead eyebrow="02 / History" title="From Reims to the hybrid era" />
      <ol className="timeline" data-progress="center">
        {timeline.map((t) => (
          <li key={t.year} className="timeline-item" data-reveal>
            <span className="timeline-year">{t.year}</span>
            <div>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </div>
            <span className="timeline-dot" aria-hidden="true" />
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default History;
