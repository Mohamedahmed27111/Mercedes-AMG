import SectionHead from './SectionHead';
import { partners, ownership } from '../data';

const Partners = () => (
  <section id="partners" className="section partners">
    <div className="container">
      <SectionHead eyebrow="06 / Partners" title="Who builds it with us" />
      <div className="tiers">
        {partners.map((t, ti) => (
          <div key={t.tier} className="tier" data-reveal style={{ '--d': `${ti * 100}ms` }}>
            <h3>{t.tier}</h3>
            <ul>
              {t.items.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="ownership" data-reveal>
        <h3>Who owns the team</h3>
        <div className="own-bar">
          {ownership.map((o, i) => (
            <span key={o.name} style={{ '--w': `${o.share}%`, '--i': i }} />
          ))}
        </div>
        <ul>
          {ownership.map((o) => (
            <li key={o.name}>
              <strong>{Math.round(o.share)}%</strong> {o.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Partners;
