import { Link } from 'react-router-dom';
import { RESEARCH } from '../core/data/research';
import { ASSETS } from '../core/site.config';
import { AVAILABILITY } from '../core/availability';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import styles from './sections.module.scss';

export function Research() {
  return (
    <section id="research" className="section" aria-labelledby="research-title">
      <div className="container">
        <SectionHeader
          eyebrow="Research"
          title="Research & publications"
          headingId="research-title"
          lede="Two technical papers: one in predictive maintenance, one in fair algorithm design."
        />

        <div className={styles['project-grid']}>
          {RESEARCH.map((paper, index) => (
            <Reveal key={paper.slug} delay={index * 120}>
              <article className={styles.paper}>
                <p className="label">{paper.category}</p>
                <h3 className={styles.paper__title}>
                  <Link to={`/research/${paper.slug}`}>{paper.title}</Link>
                </h3>
                <p className={styles.paper__overview}>{paper.overview}</p>

                <ul className="tags">
                  {paper.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>

                <div className={styles.paper__actions}>
                  <Link className="btn btn--primary" to={`/research/${paper.slug}`}>
                    Paper details
                  </Link>
                  <a className="btn btn--ghost" href={paper.readUrl} target="_blank" rel="noopener noreferrer">
                    Read paper<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  {AVAILABILITY.researchPdfs && (
                    <a
                      className="btn btn--ghost"
                      href={paper.slug === 'signal-to-safety' ? ASSETS.researchPaper1 : ASSETS.researchPaper2}
                      download
                    >
                      Download PDF
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
