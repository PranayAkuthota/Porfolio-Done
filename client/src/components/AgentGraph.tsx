import { useId } from 'react';
import styles from './AgentGraph.module.scss';
import { cx } from '../lib/cx';

interface GraphNode {
  id: string;
  title: string;
  sub: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone: 'primary' | 'default' | 'gate';
}

const NODES: ReadonlyArray<GraphNode> = [
  { id: 'planner', title: 'Planner', sub: 'Routes the workflow', x: 190, y: 24, w: 140, h: 56, tone: 'primary' },
  { id: 'knowledge', title: 'Knowledge', sub: 'Organizational context', x: 40, y: 150, w: 140, h: 56, tone: 'default' },
  { id: 'recommendation', title: 'Recommendation', sub: 'Next-best action', x: 190, y: 150, w: 140, h: 56, tone: 'default' },
  { id: 'risk', title: 'Risk', sub: 'Risk assessment', x: 340, y: 150, w: 140, h: 56, tone: 'default' },
  { id: 'explainability', title: 'Explainability', sub: 'Reasoning trail', x: 190, y: 276, w: 140, h: 56, tone: 'default' },
  { id: 'approval', title: 'Human approval', sub: 'Approves the brief', x: 190, y: 366, w: 140, h: 52, tone: 'gate' },
];

const EDGES: ReadonlyArray<{ d: string; delay: string }> = [
  { d: 'M260 80 C260 116 110 116 110 150', delay: '0.1s' },
  { d: 'M260 80 L260 150', delay: '0.2s' },
  { d: 'M260 80 C260 116 410 116 410 150', delay: '0.3s' },
  { d: 'M110 206 C110 242 260 242 260 276', delay: '0.6s' },
  { d: 'M260 206 L260 276', delay: '0.7s' },
  { d: 'M410 206 C410 242 260 242 260 276', delay: '0.8s' },
  { d: 'M260 332 L260 366', delay: '1s' },
];

/** Schematic of the Conclude One agent roles. Not the exact production graph. */
export function AgentGraph() {
  const id = useId();
  return (
    <div className={styles.root}>
      <svg className={styles['agent-graph']} viewBox="0 0 520 430" role="img" aria-labelledby={`${id}-t ${id}-d`}>
        <title id={`${id}-t`}>Conclude One agent roles</title>
        <desc id={`${id}-d`}>
          A planner agent routes work to knowledge, recommendation and risk agents. Their outputs feed an explainability agent, and a person approves the final brief.
        </desc>

        <g>
          {EDGES.map((edge) => (
            <path
              key={edge.d}
              className={styles.edge}
              pathLength={1}
              d={edge.d}
              style={{ animationDelay: edge.delay }}
            />
          ))}
        </g>

        <g>
          {NODES.map((node) => (
            <g
              key={node.id}
              className={cx(
                styles.node,
                node.tone === 'primary' && styles['node--primary'],
                node.tone === 'gate' && styles['node--gate'],
              )}
            >
              <rect x={node.x} y={node.y} width={node.w} height={node.h} rx={2} />
              <text className={styles['node__title']} x={node.x + node.w / 2} y={node.y + 24} textAnchor="middle">
                {node.title}
              </text>
              <text className={styles['node__sub']} x={node.x + node.w / 2} y={node.y + 42} textAnchor="middle">
                {node.sub}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
