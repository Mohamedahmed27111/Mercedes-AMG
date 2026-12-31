import { useEffect, useState } from 'react';
import Star from './Star';
import MobileMenu from './MobileMenu';
import { useScrollEffects } from '../hooks';
import { navItems } from '../data';

const sectionIds = navItems.map((item) => item.id);
// Above this width the normal navigation shows and the menu button is hidden.
const DESKTOP_QUERY = '(min-width: 993px)';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const closeMenu = () => setIsMenuOpen(false);

  useScrollEffects(setScrolled, setActive, sectionIds);

  // While the menu is open: stop the page scrolling, and close on Escape or a wider window.
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const close = () => setIsMenuOpen(false);
    const onKeyDown = (event) => event.key === 'Escape' && close();
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onWidthChange = (event) => event.matches && close();

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onWidthChange);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onWidthChange);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          <a href="#top" className="logo" aria-label="Mercedes-AMG PETRONAS F1 Team">
            <Star />
            <span className="logo-text">
              <strong>Mercedes-AMG</strong>
              <em>PETRONAS F1 Team</em>
            </span>
          </a>

          <nav className="nav" aria-label="Primary">
            <ul className="nav-list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className={`nav-link ${active === item.id ? 'is-active' : ''}`}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#newsletter" className="btn btn-small">Join us</a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} />
    </>
  );
};

export default Header;
