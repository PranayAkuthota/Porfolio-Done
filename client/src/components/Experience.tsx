import { EXPERIENCE } from '../core/data/experience';
import { cx } from '../lib/cx';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import styles from './Experience.module.scss';

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeader
          eyebrow="Experience"
          title="Where I have worked"
          headingId="experience-title"
          lede="Recent industry work in AI evaluation and backend engineering."
        />

        <ol className={styles.timeline}>
          {EXPERIENCE.map((entry, index) => (
            <li key={entry.id} className={cx(styles.entry, entry.featured && styles['entry--featured'])}>
              <Reveal delay={index * 120}>
                <div className={styles.grid}>
                  <header className={styles.meta}>
                    <p className={`label ${styles.period}`}>{entry.period}</p>
                    <h3 className={styles.org}>{entry.organization}</h3>
                    <p className={styles.role}>{entry.role}</p>
                    {entry.formerName && <p className={styles.former}>Formerly {entry.formerName}</p>}
                    <p className={styles.focus}>{entry.focus}</p>
                  </header>

                  <div className={styles.body}>
                    <p className={styles.overview}>{entry.overview}</p>

                    {entry.metrics && (
                      <dl className={styles.metrics}>
                        {entry.metrics.map((metric) => (
                          <div key={metric.label} className={styles.metric}>
                            <dt className={styles['metric__value']}>{metric.value}</dt>
                            <dd className={styles['metric__label']}>{metric.label}</dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    <ul className={styles.blocks}>
                      {entry.contributions.map((item) => (
                        <li key={item.title} className={styles.block}>
                          <h4 className={styles.block__title}>{item.title}</h4>
                          <p className={styles.block__text}>{item.text}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
