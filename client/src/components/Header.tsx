import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS, PROFILE } from '../core/content';
import { useActiveSection } from '../hooks/useActiveSection';
import { cx } from '../lib/cx';
import styles from './Header.module.scss';

const NAV_IDS = NAV_ITEMS.map((item) => item.id);

export function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(NAV_IDS, isHome);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className={cx(styles['site-header'], scrolled && styles['is-scrolled'])}>
      <div className={cx('container', styles['site-header__inner'])}>
        <Link className={styles.wordmark} to="/" aria-label={`${PROFILE.displayName}, back to top`}>
          {PROFILE.displayName}
        </Link>

        <button
          className={styles['menu-toggle']}
          type="button"
          aria-controls="site-nav"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          <span className={styles['menu-toggle__bars']} aria-hidden="true" />
        </button>

        <nav
          id="site-nav"
          className={cx(styles['site-nav'], menuOpen && styles['is-open'])}
          aria-label="Primary"
        >
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.id === 'top' ? '/' : `/#${item.id}`}
                  aria-current={activeId === item.id ? 'true' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a className={cx('btn btn--ghost', styles['site-nav__cta'])} href={`mailto:${PROFILE.email}`}>
            Let&apos;s connect
          </a>
        </nav>
      </div>
    </header>
  );
}
