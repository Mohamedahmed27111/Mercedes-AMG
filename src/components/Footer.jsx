import Star from './Star';
import { footerCols } from '../data';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-brand">
        <a href="#top" className="logo"><Star size={36} /></a>
        <p>Mercedes-AMG PETRONAS Formula One Team. Brackley, Northamptonshire, UK.</p>
      </div>
      {footerCols.map((c) => (
        <div key={c.title} className="footer-col">
          <h4>{c.title}</h4>
          <ul>
            {c.links.map(([label, href]) => (
              <li key={label}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="container footer-base">
      <p>© 2025 Mercedes-AMG PETRONAS Formula One Team. Fan-made portfolio project — not affiliated with Mercedes-AMG PETRONAS F1 Team, Mercedes-Benz Group or PETRONAS. All brand assets are property of their respective owners.</p>
    </div>
  </footer>
);

export default Footer;
