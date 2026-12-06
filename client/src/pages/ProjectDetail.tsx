import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CASE_STUDIES } from '../core/data/flows';
import { PROJECTS } from '../core/data/projects';
import { DetailBlock } from '../components/DetailBlock';
import { AgentGraph } from '../components/AgentGraph';
import { FlowDiagram } from '../components/FlowDiagram';
import { Reveal } from '../components/Reveal';
import { NotFound } from './NotFound';
import styles from './detail.module.scss';

export function ProjectDetail() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);
  const study = CASE_STUDIES.find((c) => c.slug === slug);

  useEffect(() => {
    document.title = project ? `${project.title} · Pranay Kumar Akuthota` : 'Project not found · Pranay Kumar Akuthota';
  }, [project]);

  if (!project) {
    return <NotFound message="Project not found." />;
  }

  return (
    <article>
      <header className={styles.hero}>
        <div className="container">
          <Link className={styles.back} to="/#projects">
            Back to projects
          </Link>
          <Reveal>
            <p className="label">{project.subtitle}</p>
            <h1 className={styles.title}>{project.title}</h1>
            <p className={styles.lede}>{project.summary}</p>
            <div className={styles.actions}>
              {project.liveUrl && (
                <a className="btn btn--primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live demo<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {project.repoUrl && (
                <a className="btn btn--ghost" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  Repository<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </Reveal>

          {project.image && (
            <Reveal delay={120}>
              <figure className={styles.shot}>
                <img src={project.image} alt={project.imageAlt ?? ''} decoding="async" />
              </figure>
            </Reveal>
          )}
        </div>
      </header>

      {study ? (
        <>
          <DetailBlock title="Problem" id="problem">
            <p className={styles.block__body}>{study.problem}</p>
          </DetailBlock>

          <DetailBlock title="Technical approach" id="approach">
            <ul className={styles.list}>
              {study.approach.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </DetailBlock>

          {study.agentRoles && (
            <DetailBlock title="Agent roles" id="agent-roles">
              <div className={styles.agent}>
                <div className={styles.agent__figure}>
                  <AgentGraph />
                </div>
                <p className={styles.agent__caption}>{study.agentRoles.caption}</p>
              </div>
            </DetailBlock>
          )}

          <DetailBlock title="Architecture" id="architecture">
            <div className={styles.block__body} style={{ maxWidth: 'none' }}>
              <FlowDiagram data={study.diagram} />
            </div>
          </DetailBlock>

          <DetailBlock title="Engineering decisions" id="decisions">
            <div className={styles.decisions}>
              {study.decisions.map((decision) => (
                <Reveal key={decision.title}>
                  <div className={styles.decision}>
                    <h3>{decision.title}</h3>
                    <p>{decision.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </DetailBlock>

          <DetailBlock title="Outcomes" id="outcomes">
            <ul className={styles.list}>
              {study.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </DetailBlock>
        </>
      ) : (
        <DetailBlock title="Overview" id="overview">
          <p className={styles.block__body}>
            A detailed case study for this project will be added after repository review.
          </p>
        </DetailBlock>
      )}
    </article>
  );
}
