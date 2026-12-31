import carImage from '../assets/imgs/mercedes-f1-car.webp';
import SectionHead from './SectionHead';
import { car } from '../data';

const Car = () => (
  <section id="car" className="section car">
    <div className="container">
      <SectionHead eyebrow={`04 / The car, ${car.season}`} title={`Mercedes-AMG ${car.name}`}>
        <p className="section-sub" data-reveal style={{ '--d': '160ms' }}>{car.intro}</p>
      </SectionHead>
    </div>
    <div className="car-stage" data-progress="viewport">
      <img src={carImage} alt="Mercedes-AMG F1 W16 on track" width="1920" height="1080" loading="lazy" />
      <span className="car-stage-label">F1 W16 · Suzuka</span>
    </div>
    <div className="container">
      <div className="spec-groups">
        {car.groups.map((g, gi) => (
          <div key={g.title} className="spec-group" data-reveal style={{ '--d': `${gi * 120}ms` }}>
            <h3>{g.title}</h3>
            <dl>
              {g.rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Car;
