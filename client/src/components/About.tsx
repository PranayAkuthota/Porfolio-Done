import { useState } from 'react';
import { ABOUT_PARAGRAPHS, FOCUS_AREAS, PROFILE } from '../core/content';
import { ASSETS } from '../core/site.config';
import { Reveal } from './Reveal';
import styles from './About.module.scss';

export function About() {
  // Falls back to a monogram if the portrait is missing or fails to load.
  const [portraitReady, setPortraitReady] = useState(true);

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className={`container ${styles.about__grid}`}>
        <Reveal>
          <figure className={styles.about__portrait}>
            <div className={styles.portrait__media}>
              {portraitReady ? (
                <img
                  src={ASSETS.portrait}
                  alt={PROFILE.portraitAlt}
                  loading="lazy"
                  decoding="async"
                  onError={() => setPortraitReady(false)}
                />
              ) : (
                <div className={styles['portrait-placeholder']} role="img" aria-label="Portrait placeholder">
                  <span>PA</span>
                </div>
              )}
            </div>
            <figcaption className={styles.portrait__caption}>{PROFILE.displayName}</figcaption>
          </figure>
        </Reveal>

        <div className={styles.about__copy}>
          <Reveal delay={120}>
            <h2 id="about-title" className="section-title">
              About
            </h2>

            <div className={styles.about__text}>
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>

            <div className={styles.about__focus}>
              <h3 className="label">Focus areas</h3>
              <ul className="tags">
                {FOCUS_AREAS.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
