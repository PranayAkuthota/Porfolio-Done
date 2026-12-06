import { ACHIEVEMENTS } from '../core/data/achievements';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import styles from './sections.module.scss';

export function Achievements() {
  const featured = ACHIEVEMENTS.filter((a) => a.featured);
  const others = ACHIEVEMENTS.filter((a) => !a.featured);

  return (
    <section id="achievements" className="section" aria-labelledby="achievements-title">
      <div className="container">
        <SectionHeader
          eyebrow="Achievements"
          title="Recognition and results"
          headingId="achievements-title"
          lede="Machine learning, competitive programming and academic results."
        />

        <div className={styles['achievement-featured']}>
          {featured.map((item, index) => (
            <Reveal key={item.title} delay={index * 100}>
              <article className={styles['achievement-featured__card']}>
                <p className="label">{item.category}</p>
                <p className={styles.figure}>{item.figure ?? item.title}</p>
                <h3 className={styles.achievement__title}>{item.title}</h3>
                <p className={styles.achievement__detail}>{item.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className={styles['achievement-grid']}>
          {others.map((item) => (
            <article key={item.title} className={styles.achievement}>
              <p className="label">{item.category}</p>
              <h3 className={styles.achievement__title}>{item.title}</h3>
              <p className={styles.achievement__detail}>{item.detail}</p>
              {item.figure && <p className={styles.achievement__figure}>{item.figure}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
