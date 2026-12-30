import { HINTS } from './hints';

/** The label a lock sits beside. A pad or a trackball without its own label has the name of its first field. */
const LABELS = [
  '.dialkit-slider-label', '.dialkit-labeled-control-label', '.dialkit-color-label', '.dialkit-text-label',
  '.dialkit-select-label', '.dialkit-image-label', '.dialkit-anchor-label', '.dialkit-pad-label',
  '.dialkit-fields-label', '.dialkit-folder-title', '.dialkit-pad-field > span', '.dialkit-fields-field > span',
].join(',');
const LOCK = '.dialkit-lock';
const EVENTS = ['pointerdown', 'mousedown', 'click', 'dblclick', 'keydown', 'beforeinput', 'paste', 'drop'];
const PASSING_KEYS = ['Tab', 'Escape', 'Shift', 'Control', 'Alt', 'Meta'];

const SHACKLE = 'M5.375 7.625V5.25C5.375 3.65 6.4 2.625 8 2.625S10.625 3.65 10.625 5.25V7.625';
const BODY = 'M6.125 7.625H9.875C12.313 7.625 12.875 8.187 12.875 10.625V10.875C12.875 13.313 12.313 13.875 9.875 13.875H6.125C3.687 13.875 3.125 13.313 3.125 10.875V10.625C3.125 8.187 3.687 7.625 6.125 7.625Z';

/** Where a lock goes: at the end of the label's text. A row with no label shown has no place for it. */
function placeOf(host: HTMLElement): { left: string; top: string } | undefined {
  const label = [...host.querySelectorAll<HTMLElement>(LABELS)].find((node) => node.offsetWidth > 0);
  if (!label) return undefined;
  const range = document.createRange();
  range.selectNodeContents(label);
  const box = host.getBoundingClientRect();
  const text = range.getBoundingClientRect();
  const scale = host.offsetWidth && box.width ? box.width / host.offsetWidth : 1;
  const end = Math.min(text.right, label.getBoundingClientRect().right);
  return { left: `${(end - box.left) / scale}px`, top: `${(text.top + text.height / 2 - box.top) / scale}px` };
}

/** Writes only what changed: a write makes the next lock's read lay the page out again. */
function place(lock: HTMLElement, at: ReturnType<typeof placeOf>): void {
  if (lock.hidden !== !at) lock.hidden = !at;
  if (!at) return;
  if (lock.style.getPropertyValue('--dial-lock-left') !== at.left) lock.style.setProperty('--dial-lock-left', at.left);
  if (lock.style.getPropertyValue('--dial-lock-top') !== at.top) lock.style.setProperty('--dial-lock-top', at.top);
}

/** Keeps the lock at the end of the label's text. */
function trackLabelEnd(host: HTMLElement, lock: HTMLElement): () => void {
  const measure = () => place(lock, placeOf(host));
  const observer = new ResizeObserver(measure);
  observer.observe(host);
  host.addEventListener('pointerenter', measure);
  host.addEventListener('focusin', measure);
  return () => {
    observer.disconnect();
    host.removeEventListener('pointerenter', measure);
    host.removeEventListener('focusin', measure);
  };
}

/** The hosts whose lock is not in the page yet. */
const waiting = new Map<HTMLElement, (at: ReturnType<typeof placeOf>) => void>();

/** A Tab can go to any lock, so they all come into the page first. Every read comes before any write. */
function addForTab(event: KeyboardEvent): void {
  if (event.key !== 'Tab') return;
  const adds = [...waiting].map(([host, add]) => [add, placeOf(host)] as const);
  for (const [add, at] of adds) add(at);
}

function wait(host: HTMLElement, add: (at: ReturnType<typeof placeOf>) => void): void {
  if (waiting.size === 0) document.addEventListener('keydown', addForTab, true);
  waiting.set(host, add);
}

function stopWaiting(host: HTMLElement): void {
  if (waiting.delete(host) && waiting.size === 0) document.removeEventListener('keydown', addForTab, true);
}

function shakeLock(lock: HTMLElement): void {
  const svg = lock.querySelector('svg');
  if (typeof svg?.animate !== 'function') return;
  svg.getAnimations().forEach((animation) => animation.cancel());
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  svg.animate(
    reduced
      ? { opacity: [1, 0.4, 1] }
      : { transform: ['none', 'translateX(-2px) rotate(-10deg)', 'translateX(2px) rotate(9deg)', 'translateX(-1px) rotate(-6deg)', 'translateX(1px) rotate(3deg)', 'none'] },
    { duration: 275, easing: 'ease-out' },
  );
}

/** Stops every edit inside `content`, and calls `onTry` when one is tried. Tab, scrolling and the lock still work. */
export function blockLocked(content: Element, onTry: () => void): () => void {
  const block = (event: Event) => {
    if (event.target instanceof Element && event.target.closest(LOCK)) return;
    if (event instanceof KeyboardEvent && PASSING_KEYS.includes(event.key)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (event.type === 'pointerdown' || (event instanceof KeyboardEvent && !event.repeat)) onTry();
  };
  for (const name of EVENTS) content.addEventListener(name, block, true);
  content.setAttribute('data-control-locked', 'true');
  return () => {
    for (const name of EVENTS) content.removeEventListener(name, block, true);
    content.removeAttribute('data-control-locked');
  };
}

export interface LockProps {
  /** What the lock protects, for its accessible name. */
  label: string;
  locked: boolean;
  onToggle: (locked: boolean) => void;
}

/**
 * The lock button beside the label of `host`, and the guard that keeps the
 * pointer and the keyboard off `content` while it is on: the whole host by
 * default, or nothing while there is no content to guard.
 */
export function mountLock(host: HTMLElement, initial: LockProps, content: HTMLElement | null = host) {
  let props = initial;
  let unblock: (() => void) | undefined;
  let button: HTMLButtonElement | undefined;
  let untrack: (() => void) | undefined;

  function add(at = placeOf(host)) {
    if (button) return;
    stopWaiting(host);
    host.removeEventListener('pointerenter', enter);
    host.removeEventListener('focusin', enter);
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'dialkit-lock';
    button.dataset.hint = HINTS.lock;
    button.innerHTML = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${SHACKLE}" /><path d="${BODY}" /></svg>`;
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      props.onToggle(!props.locked);
    });
    // Its state and its place come first: the fade starts from the first style it gets.
    render();
    place(button, at);
    host.dataset.lockHost = '';
    host.append(button);
    untrack = trackLabelEnd(host, button);
  }

  function enter() {
    add();
  }

  function render() {
    button?.setAttribute('aria-label', `${props.locked ? 'Unlock' : 'Lock'} ${props.label}`);
    button?.setAttribute('aria-pressed', String(props.locked));
    if (props.locked && content) {
      unblock ??= blockLocked(content, shake);
    } else {
      unblock?.();
      unblock = undefined;
    }
  }

  function shake() {
    if (button) shakeLock(button);
  }

  // An open lock shows only while the pointer or the focus is in the host.
  // Each lock measures its label, so a panel that opens adds none of them.
  // A folder mounts its lock again when it opens or closes, under the pointer.
  const inUse = props.locked || host.matches(':hover') || host.contains(document.activeElement);
  if (inUse || !window.matchMedia('(hover: hover)').matches) {
    add();
  } else {
    render();
    host.addEventListener('pointerenter', enter);
    host.addEventListener('focusin', enter);
    wait(host, add);
  }
  return {
    shake,
    update(next: LockProps) {
      props = next;
      if (props.locked) add();
      render();
    },
    destroy() {
      stopWaiting(host);
      host.removeEventListener('pointerenter', enter);
      host.removeEventListener('focusin', enter);
      unblock?.();
      untrack?.();
      button?.remove();
      delete host.dataset.lockHost;
    },
  };
}
