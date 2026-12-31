import georgeImage from '../assets/imgs/george-russell.jpg';
import lewisImage from '../assets/imgs/lewis-hamilton.jpg';
import SectionHead from './SectionHead';
import Facts from './Facts';
import { drivers, legend } from '../data';

const driverImages = { george: georgeImage };

const Drivers = () => (
  <section id="drivers" className="section drivers">
    <div className="container">
      <SectionHead eyebrow="03 / Drivers" title="The line-up">
        <p className="section-sub" data-reveal style={{ '--d': '160ms' }}>
          Two drivers, two generations of talent. The team’s future is built around them.
        </p>
      </SectionHead>

      <div className="driver-list">
        {drivers.map((d, i) => (
          <article key={d.last} className={`driver ${i % 2 ? 'reverse' : ''}`}>
            <div className="driver-visual" data-reveal="mask">
              {d.image ? (
                <img src={driverImages[d.image]} alt={`${d.first} ${d.last}`} width="612" height="408" loading="lazy" />
              ) : (
                <div className="driver-mono" aria-hidden="true">
                  <span>{d.number}</span>
                  <small>{d.last}</small>
                </div>
              )}
              <span className="driver-number">#{d.number}</span>
            </div>
            <div className="driver-info">
              <p className="eyebrow" data-reveal>{d.role} / {d.country}</p>
              <h3 className="driver-name" data-reveal style={{ '--d': '80ms' }}>
                {d.first} <strong>{d.last}</strong>
              </h3>
              <p className="driver-bio" data-reveal style={{ '--d': '160ms' }}>{d.bio}</p>
              <Facts items={d.facts} className="compact" data-reveal style={{ '--d': '240ms' }} />
            </div>
          </article>
        ))}
      </div>

      <aside className="legend" data-reveal>
        <img src={lewisImage} alt={legend.name} width="612" height="408" loading="lazy" />
        <div className="legend-text">
          <p className="eyebrow">Legacy / {legend.years}</p>
          <h3>{legend.name}</h3>
          <p>{legend.text}</p>
        </div>
        <ul className="legend-figures">
          {legend.figures.map((f) => (
            <li key={f.label}>
              <strong>{f.value}</strong>
              <span>{f.label}</span>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  </section>
);

export default Drivers;
