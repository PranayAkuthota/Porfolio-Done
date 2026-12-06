import { PROFILE } from '../core/content';
import styles from './Hero.module.scss';

/** Identity-first hero: name, role, headline, introduction and calls to action. */
export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className="container">
        <div className={styles.meta}>
          <p className="label">{PROFILE.academic}</p>
          <p className={`label ${styles.role}`}>{PROFILE.role}</p>
        </div>

        <p className={styles.name}>{PROFILE.displayName}</p>

        <h1 id="hero-title" className={styles.title}>
          {PROFILE.headline}
        </h1>

        <div className={styles.foot}>
          <div className={styles.actions}>
            <a className="btn btn--primary" href="/#contact">
              Get in touch
            </a>
            <a className="btn btn--ghost" href="/#projects">
              Explore projects
            </a>
            <div className={styles.links}>
              <a href="/#research">Research</a>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <p className={styles.intro}>{PROFILE.intro}</p>
        </div>
      </div>
    </section>
  );
}
