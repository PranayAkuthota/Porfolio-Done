import { EXPERTISE } from '../core/data/skills';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import styles from './sections.module.scss';

export function Expertise() {
  return (
    <section id="expertise" className="section" aria-labelledby="expertise-title">
      <div className="container">
        <SectionHeader
          eyebrow="Expertise"
          title="Technical expertise"
          headingId="expertise-title"
          lede="Grouped by discipline. AI and agent work comes first."
        />

        <div className={styles.skills}>
          {EXPERTISE.map((group, index) => (
            <Reveal key={group.title} delay={index * 60}>
              <div className={styles['skill-group']}>
                <h3>{group.title}</h3>
                <ul className="tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
