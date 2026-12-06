import { Link } from 'react-router-dom';
import styles from './detail.module.scss';

export function NotFound({ message }: { message: string }) {
  return (
    <section className={styles.notfound}>
      <div className="container">
        <p className="label">Not found</p>
        <h1 className={styles.title}>{message}</h1>
        <div className={styles.actions}>
          <Link className="btn btn--primary" to="/">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
