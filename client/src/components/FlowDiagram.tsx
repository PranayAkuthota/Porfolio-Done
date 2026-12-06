import { useId } from 'react';
import type { FlowDiagramData, FlowNode } from '../types/portfolio';
import { cx } from '../lib/cx';
import styles from './FlowDiagram.module.scss';

const DEFAULT_W = 140;
const DEFAULT_H = 56;

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

const boxOf = (node: FlowNode): Box => ({
  x: node.x,
  y: node.y,
  w: node.w ?? DEFAULT_W,
  h: node.h ?? DEFAULT_H,
});

/** Curved connector between two boxes, leaving from the side that faces the target. */
function connector(a: Box, b: Box): string {
  const ax = a.x + a.w / 2;
  const ay = a.y + a.h / 2;
  const bx = b.x + b.w / 2;
  const by = b.y + b.h / 2;
  const dx = bx - ax;
  const dy = by - ay;

  if (Math.abs(dx) >= Math.abs(dy)) {
    const sx = dx > 0 ? a.x + a.w : a.x;
    const ex = dx > 0 ? b.x : b.x + b.w;
    if (Math.abs(ay - by) < 1) return `M${sx} ${ay} L${ex} ${by}`;
    const mx = (sx + ex) / 2;
    return `M${sx} ${ay} C${mx} ${ay} ${mx} ${by} ${ex} ${by}`;
  }

  const sy = dy > 0 ? a.y + a.h : a.y;
  const ey = dy > 0 ? b.y : b.y + b.h;
  if (Math.abs(ax - bx) < 1) return `M${ax} ${sy} L${bx} ${ey}`;
  const my = (sy + ey) / 2;
  return `M${ax} ${sy} C${ax} ${my} ${bx} ${my} ${bx} ${ey}`;
}

/** Schematic workflow diagram rendered from data. Labels are simplified. */
export function FlowDiagram({ data }: { data: FlowDiagramData }) {
  const id = useId();
  const byId = new Map(data.nodes.map((node) => [node.id, node]));

  return (
    <figure className={styles.figure}>
      <svg
        className={styles.diagram}
        viewBox={`0 0 ${data.width} ${data.height}`}
        role="img"
        aria-labelledby={`${id}-t ${id}-d`}
      >
        <title id={`${id}-t`}>{data.title}</title>
        <desc id={`${id}-d`}>{data.caption}</desc>

        <g>
          {data.edges.map((edge, index) => {
            const from = byId.get(edge.from);
            const to = byId.get(edge.to);
            if (!from || !to) return null;
            return (
              <path
                key={`${edge.from}-${edge.to}`}
                className={styles.edge}
                pathLength={1}
                d={connector(boxOf(from), boxOf(to))}
                style={{ animationDelay: `${0.15 + index * 0.18}s` }}
              />
            );
          })}
        </g>

        <g>
          {data.nodes.map((node) => {
            const box = boxOf(node);
            return (
              <g
                key={node.id}
                className={cx(
                  styles.node,
                  node.tone === 'primary' && styles['node--primary'],
                  node.tone === 'gate' && styles['node--gate'],
                  node.tone === 'data' && styles['node--data'],
                )}
              >
                <rect x={box.x} y={box.y} width={box.w} height={box.h} rx={2} />
                <text className={styles['node__title']} x={box.x + box.w / 2} y={box.y + 24} textAnchor="middle">
                  {node.label}
                </text>
                {node.sub && (
                  <text className={styles['node__sub']} x={box.x + box.w / 2} y={box.y + 42} textAnchor="middle">
                    {node.sub}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>
      <figcaption className={styles.caption}>{data.caption}</figcaption>
    </figure>
  );
}
