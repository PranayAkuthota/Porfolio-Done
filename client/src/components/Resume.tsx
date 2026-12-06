import { ASSETS } from '../core/site.config';
import { AVAILABILITY } from '../core/availability';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import styles from './sections.module.scss';

export function Resume() {
  const anyAvailable = AVAILABILITY.resumeAi || AVAILABILITY.resumeGeneral;

  return (
    <section id="resume" className="section" aria-labelledby="resume-title">
      <div className="container">
        <Reveal>
          <div className={styles.resume}>
            <div>
              <SectionHeader eyebrow="Resume" title="Download my resume" headingId="resume-title" />
              <p className={styles.resume__text}>
                A written overview of my education, experience, projects and technical skills.
              </p>
            </div>

            {anyAvailable ? (
              <div className={styles['resume__actions']}>
                {AVAILABILITY.resumeAi && (
                  <a className="btn btn--primary" href={ASSETS.resumeAi} download>
                    Download AI resume (PDF)
                  </a>
                )}
                {AVAILABILITY.resumeGeneral && (
                  <a className="btn btn--ghost" href={ASSETS.resumeGeneral} download>
                    Download general resume (PDF)
                  </a>
                )}
              </div>
            ) : (
              <p className={styles['resume__pending']}>The resume PDF will be added here.</p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
