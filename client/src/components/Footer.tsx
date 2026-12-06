import { cx } from '../lib/cx';
import { PROFILE } from '../core/content';
import styles from './Footer.module.scss';

export function Footer() {
  return (
    <footer className={styles['site-footer']}>
      <div className={cx('container', styles['site-footer__inner'])}>
        <p className={styles['site-footer__meta']}>
          &copy; {new Date().getFullYear()} {PROFILE.name}
        </p>
        <nav aria-label="Social and contact">
          <ul className={styles['site-footer__links']}>
            <li>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${PROFILE.email}`}>Email</a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
