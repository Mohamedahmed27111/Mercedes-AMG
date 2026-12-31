import { navItems } from '../data';

const MobileMenu = ({ isOpen, onClose }) => (
  <>
    <div className={`menu-overlay ${isOpen ? 'active' : ''}`} onClick={onClose} />
    {/* `inert` keeps the links of a closed menu out of keyboard and screen reader reach. */}
    <nav id="mobile-menu" className={`mobile-menu ${isOpen ? 'active' : ''}`} aria-label="Mobile" inert={!isOpen}>
      <ul className="mobile-nav-list">
        {navItems.map((item, i) => (
          <li key={item.id} className="mobile-nav-item" style={{ '--i': i }}>
            <a href={item.href} className="mobile-nav-link" onClick={onClose}>
              <small>0{i + 1}</small>
              {item.label}
            </a>
          </li>
        ))}
        <li className="mobile-nav-item" style={{ '--i': navItems.length }}>
          <a href="#newsletter" className="btn" onClick={onClose}>Join us</a>
        </li>
      </ul>
    </nav>
  </>
);

export default MobileMenu;
