import { Link } from 'react-router-dom';
import type { Project } from '../types/portfolio';
import { cx } from '../lib/cx';
import styles from './ProjectCard.module.scss';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

function initialsOf(title: string): string {
  return title
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const visual = project.image ? (
    <img src={project.image} alt={project.imageAlt ?? ''} loading="lazy" decoding="async" />
  ) : (
    <div className={styles.placeholder} aria-hidden="true">
      <span>{initialsOf(project.title)}</span>
    </div>
  );

  return (
    <article className={cx(styles.card, featured && styles.featured)}>
      {project.liveUrl ? (
        // The image itself opens the live demo; the arrow chip appears on hover or focus.
        <a
          className={cx(styles.media, styles.mediaLink)}
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open the live demo of ${project.title} (opens in a new tab)`}
        >
          {visual}
          <span className={styles.cta} aria-hidden="true">
            Live demo <ArrowIcon />
          </span>
        </a>
      ) : (
        <div className={styles.media}>{visual}</div>
      )}

      <div className={styles.body}>
        <p className="label">{project.subtitle}</p>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>

        {project.highlights && project.highlights.length > 0 && (
          <ul className={styles.highlights}>
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        {project.technologies.length > 0 ? (
          <ul className={cx('tags', styles.tags)}>
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        ) : (
          <p className={styles.pending}>Stack details pending repository review.</p>
        )}

        {project.pendingReview && <p className={styles.pending}>Full description pending repository review.</p>}

        <div className={styles.actions}>
          {project.caseStudy && (
            <Link className="btn btn--primary" to={`/projects/${project.slug}`}>
              Case study
            </Link>
          )}
          {project.liveUrl && (
            <a className="btn btn--ghost" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Live demo<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {project.repoUrl && (
            <a className="btn btn--ghost" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              Repository<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
