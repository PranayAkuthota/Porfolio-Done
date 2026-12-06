import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import styles from '../pages/detail.module.scss';

/** Titled block used by the case-study and research detail pages. */
export function DetailBlock({ title, id, children }: { title: string; id: string; children: ReactNode }) {
  return (
    <section className={styles.block} aria-labelledby={id}>
      <div className="container">
        <Reveal>
          <h2 id={id} className={styles.block__title}>
            {title}
          </h2>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
