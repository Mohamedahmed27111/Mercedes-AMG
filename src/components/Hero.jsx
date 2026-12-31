import heroImage from '../assets/imgs/hero-bg.webp';
import { heroFacts } from '../data';

const Hero = () => (
  <section className="hero">
    <div className="hero-bg" style={{ backgroundImage: `url(${heroImage})` }} />
    <div className="hero-shade" />
    <div className="container hero-inner">
      <p className="eyebrow hero-eyebrow">Formula One World Championship</p>
      <h1 className="headline">
        <span className="line"><span>Unleashing Speed.</span></span>
        <span className="line"><span>Engineering <i>Excellence.</i></span></span>
      </h1>
      <p className="subheadline">
        The Mercedes-AMG PETRONAS Formula One Team: eight straight Constructors’ titles,
        two UK factories and one rule that has never changed since 1954. Build it better.
      </p>
      <div className="hero-actions">
        <a href="#about" className="btn">Explore the team</a>
        <a href="#car" className="link-arrow">See the W16</a>
      </div>
    </div>
    <ul className="hero-facts container">
      {heroFacts.map((f) => (
        <li key={f.label}>
          <strong>{f.value}</strong>
          <span>{f.label}</span>
        </li>
      ))}
    </ul>
    <a href="#about" className="scroll-cue" aria-label="Scroll down"><span /></a>
  </section>
);

export default Hero;
