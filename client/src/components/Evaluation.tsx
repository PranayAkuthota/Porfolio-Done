import { EVALUATION_FLOW } from '../core/data/flows';
import { FlowDiagram } from './FlowDiagram';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import styles from './sections.module.scss';

const CAPABILITIES = [
  'AI agent benchmarking',
  'Reasoning evaluation',
  'Coding evaluation',
  'Debugging evaluation',
  'Planning capabilities',
  'Tool-use evaluation',
  'Terminal-based software engineering scenarios',
  'Failure analysis',
  'Evaluation reliability',
  'Benchmark robustness',
];

export function Evaluation() {
  return (
    <section id="evaluation" className="section" aria-labelledby="evaluation-title">
      <div className="container">
        <SectionHeader
          eyebrow="AI systems evaluation"
          title="Understanding how intelligent systems perform"
          headingId="evaluation-title"
        />

        <Reveal>
          <p className={styles.evaluation__intro}>
            At Ambiguity Labs I design benchmark tasks that test how frontier AI agents reason, write code, plan, debug and use tools. I analyze their outputs to find failure patterns, then refine the benchmarks themselves so the results stay reliable.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className={styles.evaluation__diagram}>
            <FlowDiagram data={EVALUATION_FLOW} />
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className={styles.evaluation__capabilities}>
            <h3 className="label">Capabilities evaluated</h3>
            <ul className="tags" style={{ marginTop: '1rem' }}>
              {CAPABILITIES.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
            <p className={styles.evaluation__note}>
              Confidential company information and proprietary benchmark tasks are not shown.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
