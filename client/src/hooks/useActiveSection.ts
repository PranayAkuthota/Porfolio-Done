import { useEffect, useState } from 'react';

/**
 * Returns the id of the section currently in the upper part of the viewport.
 * Inactive when `enabled` is false (for example on detail pages).
 */
export function useActiveSection(ids: ReadonlyArray<string>, enabled: boolean): string {
  const [active, setActive] = useState(ids[0] ?? 'top');
  const key = ids.join('|');

  useEffect(() => {
    if (!enabled) return;
    const update = () => {
      const probe = window.innerHeight * 0.33;
      let current = ids[0] ?? 'top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
    // `key` captures the ids array's contents.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled]);

  return enabled ? active : '';
}
