import { marqueeItems } from '../data';

const Marquee = () => (
  <div className="marquee" aria-hidden="true">
    <div className="marquee-track">
      {[0, 1].map((k) => (
        <div className="marquee-group" key={k}>
          {marqueeItems.map((t) => (
            <span key={t + k}>{t}<i /></span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default Marquee;
