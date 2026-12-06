import { PROJECTS } from '../core/data/projects';
import { FULL_STACK_GROUPS } from '../core/data/skills';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import styles from './sections.module.scss';

/**
 * Full-stack and backend work. Rendered inside the Projects section, directly
 * after the AI projects, with the same heading treatment.
 */
export function BackendProjects() {
  const backend = PROJECTS.filter((p) => p.kind === 'backend');

  return (
    <div id="backend" className={styles.subsection} aria-labelledby="backend-title">
      <SectionHeader
        eyebrow="Full stack & backend"
        title="Beyond AI: Engineering Complete Products"
        headingId="backend-title"
        lede="Beyond building intelligent systems, I enjoy engineering the software foundations that make them work in the real world. My experience spans backend architecture, APIs, databases, authentication and complete application development."
      />

      <div className={styles['three-grid']}>
        {backend.map((project, index) => (
          <Reveal key={project.slug} delay={index * 100}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className={styles.subhead}>
          <h3 className="label">Stack</h3>
          <div className={styles['stack-groups']}>
            {FULL_STACK_GROUPS.map((group) => (
              <div key={group.title} className={styles['stack-group']}>
                <h3>{group.title}</h3>
                <ul className="tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
