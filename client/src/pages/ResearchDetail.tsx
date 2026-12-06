import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { RESEARCH } from '../core/data/research';
import { AVAILABILITY } from '../core/availability';
import { ASSETS } from '../core/site.config';
import { DetailBlock } from '../components/DetailBlock';
import { NotFound } from './NotFound';
import styles from './detail.module.scss';

export function ResearchDetail() {
  const { slug } = useParams();
  const paper = RESEARCH.find((p) => p.slug === slug);

  useEffect(() => {
    document.title = paper ? `${paper.title} · Pranay Kumar Akuthota` : 'Paper not found · Pranay Kumar Akuthota';
  }, [paper]);

  if (!paper) {
    return <NotFound message="Paper not found." />;
  }

  const pdfHref = paper.slug === 'signal-to-safety' ? ASSETS.researchPaper1 : ASSETS.researchPaper2;

  return (
    <article>
      <header className={styles.hero}>
        <div className="container">
          <Link className={styles.back} to="/#research">
            Back to research
          </Link>
          <p className="label">{paper.category}</p>
          <h1 className={styles.title}>{paper.title}</h1>
          <p className={styles.lede}>{paper.overview}</p>
          <div className={styles.actions}>
            <a className="btn btn--primary" href={paper.readUrl} target="_blank" rel="noopener noreferrer">
              Read paper<span className="sr-only"> (opens in a new tab)</span>
            </a>
            {AVAILABILITY.researchPdfs && (
              <a className="btn btn--ghost" href={pdfHref} download>
                Download PDF
              </a>
            )}
          </div>
        </div>
      </header>

      <DetailBlock title="Research problem" id="problem">
        <p className={styles.block__body}>{paper.problem}</p>
      </DetailBlock>

      <DetailBlock title="Methodology" id="methodology">
        <ul className={styles.list}>
          {paper.methodology.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </DetailBlock>

      <DetailBlock title="Algorithms" id="algorithms">
        <ul className={`tags ${styles.tags}`}>
          {paper.algorithms.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </DetailBlock>

      <DetailBlock title="Experimental setup" id="setup">
        <ul className={styles.list}>
          {paper.experimentalSetup.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </DetailBlock>

      <DetailBlock title="Results" id="results">
        <ul className={styles.list}>
          {paper.results.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </DetailBlock>

      <DetailBlock title="Findings" id="findings">
        <ul className={styles.list}>
          {paper.findings.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className={styles['paper-note']}>Details are summarized from the project brief. The full paper is the authoritative source.</p>
      </DetailBlock>
    </article>
  );
}
