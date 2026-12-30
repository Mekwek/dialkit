import { useEffect, useRef } from 'react';
import { DIE_OUTLINE, dieFace, rollDie } from '../dice';
import { HINTS } from '../hints';

const FIRST_FACE = 5;

/** The dice in a folder's header: a click gives the folder's controls random values. */
export function DiceButton({ title, onRandomize }: { title: string; onRandomize: () => void }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const face = useRef(FIRST_FACE);
  const stop = useRef<() => void>(undefined);
  useEffect(() => () => stop.current?.(), []);

  return (
    <button
      type="button"
      className="dialkit-folder-dice"
      aria-label={`Randomize ${title}`}
      data-hint={HINTS.sectionRandomize}
      onClick={(e) => {
        e.stopPropagation();
        stop.current?.();
        // Never the same face twice in a row, so each click shows.
        face.current = 1 + ((face.current + Math.floor(Math.random() * 5)) % 6);
        if (svgRef.current) stop.current = rollDie(svgRef.current, face.current);
        onRandomize();
      }}
    >
      <svg ref={svgRef} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={DIE_OUTLINE} strokeWidth="1.25" />
        <path d={dieFace(FIRST_FACE)} strokeWidth="1.95" />
      </svg>
    </button>
  );
}
