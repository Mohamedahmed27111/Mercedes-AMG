import SectionHead from './SectionHead';
import Facts from './Facts';
import { about } from '../data';

const About = () => (
  <section id="about" className="section about">
    <div className="container split">
      <div className="split-lead">
        <SectionHead eyebrow={about.eyebrow} title={about.title} />
      </div>
      <div className="split-body">
        {about.paragraphs.map((p, i) => (
          <p key={i} className="lede" data-reveal style={{ '--d': `${i * 120}ms` }}>{p}</p>
        ))}
        <Facts items={about.facts} data-reveal />
      </div>
    </div>
  </section>
);

export default About;
