import { Reveal } from './Reveal';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  headingId: string;
  lede?: string;
}

export function SectionHeader({ eyebrow, title, headingId, lede }: SectionHeaderProps) {
  return (
    <header className="section-header">
      <Reveal>
        <p className="label">{eyebrow}</p>
        <h2 id={headingId} className="section-title">
          {title}
        </h2>
        {lede && <p className="section-lede">{lede}</p>}
      </Reveal>
    </header>
  );
}
