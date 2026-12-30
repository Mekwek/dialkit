/** The dice button's icon: its outline, then the dots of the face it shows. */
export const DIE_OUTLINE = 'M6.125 2.125h3.75c3.25 0 4 .75 4 4v3.75c0 3.25-.75 4-4 4h-3.75c-3.25 0-4-.75-4-4v-3.75c0-3.25.75-4 4-4Z';

/** The cells of a 3 by 3 grid each face fills, from 1 to 6. */
const FACES = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
const POINTS = [5.25, 8, 10.75];
/** How long the die shows each face while it rolls. */
const FACE_MS = 75;

export function dieFace(face: number): string {
  return FACES[face - 1].map((cell) => `M${POINTS[cell % 3]} ${POINTS[Math.floor(cell / 3)]}h.01`).join('');
}

/** Rolls the die to `face`: it turns, and its last path passes two other faces on the way. */
export function rollDie(svg: SVGSVGElement, face: number): () => void {
  const dots = svg.lastElementChild;
  const show = (value: number) => dots?.setAttribute('d', dieFace(1 + ((value - 1) % 6)));
  svg.getAnimations?.().forEach((animation) => animation.cancel());
  if (typeof svg.animate !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    show(face);
    return () => {};
  }
  svg.animate(
    [
      { transform: 'rotate(0)' },
      { transform: 'translateY(-2px) rotate(72deg) scale(.83)', offset: 0.27 },
      { transform: 'translateY(.5px) rotate(188deg) scale(1.04)', offset: 0.73 },
      { transform: 'rotate(180deg)' },
    ],
    { duration: 320, easing: 'cubic-bezier(.27,.6,.35,1)' },
  );
  show(face + 2);
  const timers = [setTimeout(() => show(face + 4), FACE_MS), setTimeout(() => show(face), FACE_MS * 2)];
  return () => timers.forEach(clearTimeout);
}
