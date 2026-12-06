import { PROJECTS } from '../core/data/projects';
import { AI_STACK_GROUPS } from '../core/data/skills';
import { BackendProjects } from './BackendProjects';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import styles from './sections.module.scss';

export function AIProjects() {
  const flagship = PROJECTS.find((p) => p.slug === 'conclude-one');
  const supporting = PROJECTS.filter((p) => p.kind === 'ai' && p.slug !== 'conclude-one');

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeader
          eyebrow="Projects"
          title="Featured AI projects"
          headingId="projects-title"
          lede="Agentic decision systems, retrieval pipelines and applied AI tooling, followed by the full-stack products I have engineered."
        />

        {flagship && (
          <div className={styles['featured-wrap']}>
            <Reveal>
              <ProjectCard project={flagship} featured />
            </Reveal>
          </div>
        )}

        <div className={styles['project-grid']}>
          {supporting.map((project, index) => (
            <Reveal key={project.slug} delay={index * 120}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <div className={styles.subsection}>
          <div className={styles.subhead}>
            <h3 className="label">AI stack</h3>
            <div className={styles['stack-groups']}>
              {AI_STACK_GROUPS.map((group) => (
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
        </div>

        <BackendProjects />
      </div>
    </section>
  );
}
