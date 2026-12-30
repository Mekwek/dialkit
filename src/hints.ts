import { DEFAULT_PRESET_WORD, DialStore, type ControlMeta, type PresetWord } from './store/DialStore';

type Listener = () => void;

/** How HintStore's `show` and `hide` reach the mounted hint listeners. */
type HintDisplay = { show(element: HTMLElement, text: string): void; hide(element?: HTMLElement): void };

/** `y` is the hint's edge that faces its row: its bottom when above, its top when below. */
export type HintPosition = { left: number; y: number; above: boolean };

/** The side of its element a hint sits on, set with `data-hint-side` on the element. */
export type HintSide = 'left' | 'right' | 'above' | 'below';

type Box = { left: number; top: number; right?: number; bottom: number };

const TIP_KEY = 'dialkit-hint-tip-seen';
const GAP = 6;
/** The gap between a hint and its element when it sits on a side (`data-hint-side`). */
const SIDE_GAP = 8;
const MARGIN = 8;
/** How long the dim takes to fade back. Matches theme.css. */
const FADE_MS = 120;
const FOCUSABLE = 'button, input, select, textarea, [tabindex]';
/** Buttons in one toolbar share its left edge, so the hint does not jump between them. */
const ALIGN = '.dialkit-panel-toolbar, .dialkit-panel-section-toolbar';

/**
 * The hints of DialKit's own parts. They show with no setup, like a
 * control's own hint.
 */
export const HINTS = {
  panel: 'Closes the panel to a small button. Click the button to open it again.',
  /** A panel's header when its host closes the panel (`onClose`). */
  panelClose: 'Closes the panel.',
  copy: "Copies the panel's values as text, ready to paste into code.",
  sectionReset: 'Sets every control in this section back to its default.',
  lock: 'Keeps this value as it is: no edit in the panel, no reset and no dice changes it.',
  sectionRandomize: 'Gives every control in this section a random value.',
  saveVersion: 'Saves the current values as a new version, with a picture of the page.',
  version: 'Switches to this version. Double-click its name to rename it.',
  deleteVersion: 'Deletes this version.',
  allVersions: 'Shows every version side by side. Click one to switch to it.',
  transitionType: 'Easing: a curve over a set duration. Time: a spring set by its duration and bounce. Physics: a spring set by its stiffness, damping and mass.',
  easingDuration: 'How long the curve takes, in seconds.',
  springDuration: 'How long the spring takes to settle, in seconds.',
  bounce: 'How far the motion overshoots and swings back. 0 has no bounce.',
  stiffness: 'How hard the spring pulls toward its target. Higher is faster.',
  damping: 'How fast the spring slows down. Lower swings more.',
  mass: 'How heavy the moving thing is. Higher is slower and swings more.',
  colorPlane: 'Drag to change how light and how strong the color is.',
  colorHue: 'Drag to change the hue.',
  colorOpacity: 'Drag to change how see-through the color is.',
  imageUpload: 'Adds an image from your computer.',
  imageClear: 'Removes the image.',
} as const;

/**
 * The hints of the version pictures' parts (HINTS' version hints), in the
 * word a panel calls its versions (`presetWord`).
 */
export function presetHints(word: PresetWord = DEFAULT_PRESET_WORD) {
  const noun = word.singular.toLowerCase();
  return {
    saveVersion: `Saves the current values as a new ${noun}, with a picture of the page.`,
    version: `Switches to this ${noun}. Double-click its name to rename it.`,
    deleteVersion: `Deletes this ${noun}.`,
    allVersions: `Shows every ${noun} side by side. Click one to switch to it.`,
  };
}

/** The version menu's hints, in the word its rows go by: versions, a timeline's sequences, or a panel's `presetWord`. */
export function versionHints(noun: string = 'version', { editable = true, lockable = true } = {}) {
  if (!editable) return { versions: `Switches to another ${noun}.`, versionActions: '' };
  return lockable ? {
    versions: `Switches to another ${noun}. Rename, lock or delete a ${noun} from the list.`,
    versionActions: `Shows rename, lock and delete for this ${noun}.`,
  } : {
    versions: `Switches to another ${noun}. Rename or delete a ${noun} from the list.`,
    versionActions: `Shows rename and delete for this ${noun}.`,
  };
}

/** The hints of the timeline bar's parts, shown while the hint key (H) is held. */
export const TIMELINE_HINTS = {
  play: 'Plays or pauses the sequence.',
  replay: 'Plays the sequence again from the start.',
  loop: 'Loops the sequence endlessly.',
  toggle: "Opens or closes the timeline's tracks.",
  ruler: 'Drag to move the playhead. Option-drag, Option-scroll or pinch to zoom. Shift-click resets the zoom.',
  playhead: 'The current time. Drag to scrub.',
  copy: "Copies the sequence's values as text, ready to paste into code.",
  resize: 'Drag to make the timeline taller or shorter.',
  overview: 'Drag to move through the whole sequence.',
  closeEditor: 'Closes the clip editor.',
};

/**
 * Whether this browser has seen a hint yet, shared by every panel. Until
 * then, every panel ends with a tip that points to the hint key.
 */
class HintStoreClass {
  private tipSeen = false;
  private key = 'h';
  private listeners = new Set<Listener>();
  /** The mounted hint listeners' own show and hide, while they run. */
  private display: HintDisplay | undefined;
  /** Keeps the listeners mounted while a host's hint shows. */
  private hostHint: { destroy(): void } | undefined;

  /**
   * Shows `text` above `element` without the hint key, as a host does after
   * the pointer rests on an element for a moment (500ms in theca). The
   * element must sit inside a `.dialkit-root`. The hint stays until
   * `hide(element)`, a held key shows another, or the pointer leaves the
   * window.
   */
  show(text: string, element: HTMLElement): void {
    if (!text) return;
    this.hostHint ??= mountHints();
    this.display?.show(element, text);
  }

  /** Hides the hint, if `element` is the one it shows for, or any hint without one. */
  hide(element?: HTMLElement): void {
    this.display?.hide(element);
    this.hostHint?.destroy();
    this.hostHint = undefined;
  }

  /** Called by the mounted listeners: how `show` and `hide` reach them. */
  attachDisplay(display: HintDisplay): () => void {
    this.display = display;
    return () => {
      if (this.display === display) this.display = undefined;
    };
  }

  /** The key held to show hints, H by default. */
  getKey(): string {
    return this.key;
  }

  /** Changes the key held to show hints, for a page that uses H itself. */
  setKey(key: string): void {
    const next = key.toLowerCase();
    if (next === this.key) return;
    this.key = next;
    this.notify();
  }

  /** True once a hint has shown in this browser, and on the server. */
  isTipSeen(): boolean {
    if (this.tipSeen || typeof window === 'undefined') return true;
    try {
      return window.localStorage.getItem(TIP_KEY) === '1';
    } catch {
      return false;
    }
  }

  /** Called when the key is released after a hint: the tip has done its job. */
  markTipSeen(): void {
    if (this.tipSeen) return;
    this.tipSeen = true;
    try {
      window.localStorage.setItem(TIP_KEY, '1');
    } catch {
      // Without storage, the tip stays hidden for this page only.
    }
    this.notify();
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }
}

export const HintStore = /* @__PURE__ */ new HintStoreClass();

/** Whether any action button in the tree has a hint: those are ControlRenderer's own rows. */
export function hasActionHints(controls: ControlMeta[]): boolean {
  return controls.some((control) => (control.type === 'action' && !!control.hint) || (!!control.children && hasActionHints(control.children)));
}

function isEditable(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  return !!el && (el.isContentEditable || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT');
}

/**
 * Whether a key press holds the hint key, H unless `HintStore.setKey` changed
 * it. Typing in a field, a press with a modifier, and a shortcut assigned to
 * the key all leave it alone.
 */
export function isHintKey(event: Pick<KeyboardEvent, 'key' | 'altKey' | 'ctrlKey' | 'metaKey' | 'shiftKey' | 'target'>): boolean {
  const key = HintStore.getKey();
  if (event.key?.toLowerCase() !== key) return false;
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return false;
  if (isEditable(event.target)) return false;
  return !DialStore.resolveShortcutTarget(key);
}

/**
 * Where a hint sits, relative to its root: above the row on its left edge,
 * below it when there is no room above, and inside the viewport. It is
 * placed by the edge that faces the row, so a sentence of another height
 * grows away from the row.
 */
export function getHintPosition(
  row: Box,
  root: Pick<Box, 'left' | 'top'>,
  size: { width: number; height: number },
  viewport: { width: number; height: number }
): HintPosition {
  const above = row.top - GAP - size.height >= MARGIN;
  const left = Math.max(MARGIN, Math.min(row.left, viewport.width - size.width - MARGIN));
  const y = above ? row.top - GAP : row.bottom + GAP;
  return { left: left - root.left, y: y - root.top, above };
}

/** The side an element's hint sits on (`data-hint-side`), or none for the usual place. */
export function hintSideOf(element: HTMLElement): HintSide | undefined {
  const side = element.dataset.hintSide;
  return side === 'left' || side === 'right' || side === 'above' || side === 'below' ? side : undefined;
}

/**
 * Where a hint sits on one side of its element (`data-hint-side`), relative
 * to its root: 8px off that side, centred on the other axis, and inside the
 * viewport. Returns the hint's top left corner.
 */
export function getHintSidePosition(
  row: Required<Box>,
  root: Pick<Box, 'left' | 'top'>,
  size: { width: number; height: number },
  viewport: { width: number; height: number },
  side: HintSide
): { left: number; top: number } {
  const left = side === 'right' ? row.right + SIDE_GAP
    : side === 'left' ? row.left - SIDE_GAP - size.width
      : (row.left + row.right - size.width) / 2;
  const top = side === 'below' ? row.bottom + SIDE_GAP
    : side === 'above' ? row.top - SIDE_GAP - size.height
      : (row.top + row.bottom - size.height) / 2;
  return {
    left: Math.max(MARGIN, Math.min(left, viewport.width - size.width - MARGIN)) - root.left,
    top: Math.max(MARGIN, Math.min(top, viewport.height - size.height - MARGIN)) - root.top,
  };
}

/**
 * The areas a hint dims, nearest first: an open picker or clip editor, a box
 * a host draws around DialKit rows and marks with `data-hint-area`, the
 * panel's outer box (its root folder inside can be taller and scroll), the
 * root folder, the timeline bar. Without one, the root of a custom layout
 * dims.
 */
const DIM_AREAS = [
  '.dialkit-color-popover',
  '.dialkit-image-popover',
  '.dialkit-timeline-popover',
  '.dialkit-background-popover',
  '.dialkit-background-shape-menu',
  '[data-hint-area]',
  '.dialkit-panel-inner',
  '.dialkit-folder-root',
  '.dialkit-timeline-dock',
];

function areaOf(row: HTMLElement): HTMLElement | null {
  for (const selector of DIM_AREAS) {
    const area = row.closest<HTMLElement>(selector);
    if (area) return area;
  }
  // A row of an open menu, drawn away from its panel, that has a hint of its
  // own shows it with no dim. A list inside the panel, such as the version
  // thumbnails, dims the panel as other rows do.
  if (row.closest('[role="menu"], [role="listbox"]')) return null;
  return row.closest<HTMLElement>('.dialkit-root');
}

/** An element's corner radius, or the value of one of its radius variables. */
function radiusOf(element: Element, variable?: string): number {
  if (typeof getComputedStyle !== 'function') return 0;
  const style = getComputedStyle(element);
  return Number.parseFloat(variable ? style.getPropertyValue(variable) : style.borderTopLeftRadius) || 0;
}

/**
 * How much the transforms around an element scale it on screen, per axis,
 * such as a page that zooms the panel. A difference under a pixel is
 * rounding, not a scale.
 */
function scaleOf(element: HTMLElement): { x: number; y: number } {
  const box = element.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = element;
  return {
    x: width && Math.abs(box.width - width) >= 1 ? box.width / width : 1,
    y: height && Math.abs(box.height - height) >= 1 ? box.height / height : 1,
  };
}

let users = 0;
let stop: (() => void) | undefined;

/**
 * Hold H over a control with a hint to read it. The rest of its panel dims,
 * and the control is described by the hint while it shows. Every control
 * with a hint mounts this, and they share one set of listeners, so any
 * number of panels or controls, with or without a DialRoot, handle the key
 * once.
 */
export function mountHints(): { destroy(): void } {
  if (typeof document === 'undefined') return { destroy() {} };
  if (users++ === 0) stop ??= listen();
  let destroyed = false;
  return {
    destroy() {
      if (destroyed) return;
      destroyed = true;
      // Rows that remount in one go, such as a panel rebuilding its
      // controls, keep the listeners and a held key.
      if (--users === 0) queueMicrotask(() => {
        if (users > 0) return;
        stop?.();
        stop = undefined;
      });
    },
  };
}

const rows = new WeakMap<HTMLElement, { destroy(): void }>();

/**
 * Gives a row its hint, and keeps the hints mounted while it has one, so a
 * control shows its hint even without a ControlRenderer. Pass no hint when
 * the row goes away.
 */
export function setHint(row: HTMLElement, hint: string | undefined): void {
  if (hint) {
    if (row.dataset.hint !== hint) row.dataset.hint = hint;
  } else if (row.dataset.hint !== undefined) delete row.dataset.hint;
  const hints = rows.get(row);
  if (hint && !hints) rows.set(row, mountHints());
  else if (!hint && hints) {
    hints.destroy();
    rows.delete(row);
  }
}

function listen(): () => void {
  const tooltip = document.createElement('div');
  tooltip.className = 'dialkit-hint';
  tooltip.id = 'dialkit-hint';
  tooltip.setAttribute('role', 'tooltip');
  // The rest of the area dims: a box over the row casts a shadow over
  // everything else in it (theme.css).
  const dim = document.createElement('div');
  dim.className = 'dialkit-hint-dim';
  dim.setAttribute('aria-hidden', 'true');
  const hole = document.createElement('div');
  hole.className = 'dialkit-hint-dim-hole';
  dim.append(hole);
  // The dim and the hint share one layer. In the top layer, they paint above
  // an open picker or menu, which is there too, and nothing clips them.
  const layer = document.createElement('div');
  layer.className = 'dialkit-hint-layer';
  layer.append(dim, tooltip);
  const topLayer = typeof layer.showPopover === 'function';
  if (topLayer) layer.setAttribute('popover', 'manual');
  const raise = () => {
    if (!topLayer || !layer.isConnected) return;
    if (layer.matches(':popover-open')) layer.hidePopover();
    layer.showPopover();
  };

  let held = false;
  let hinted = false;
  let hovered: HTMLElement | null = null;
  let shown: HTMLElement | null = null;
  let area: HTMLElement | null = null;
  let described: HTMLElement | null = null;
  // The dim of a hint that just hid, while it fades out.
  let fading: ReturnType<typeof setTimeout> | undefined;
  // A row a host showed a hint for (HintStore.show), with its text.
  let hosted: { row: HTMLElement; text: string } | null = null;

  // Follows the shown row as the panel around it changes size, and notices
  // when the row goes away.
  const observer = new ResizeObserver(() => place());
  // Follows the shown row's hint when it changes or goes away.
  // A host's hint keeps its own text.
  const mutations = new MutationObserver(() => {
    if (shown && shown === hosted?.row) return;
    if (shown?.dataset.hint) show(shown);
    else hide();
  });

  const rowOf = (target: EventTarget | null): HTMLElement | null => {
    if (!(target instanceof Element)) return null;
    const row = target.closest<HTMLElement>('[data-hint]');
    // An open menu's rows, portaled away from their panel, show the hint of
    // the button that opened the menu, unless a row has its own.
    const menu = target.closest<HTMLElement>('[role="menu"], [role="listbox"]');
    if (menu && !(row && menu.contains(row))) {
      const trigger = menu.id ? document.querySelector(`[aria-controls="${menu.id}"]`) : null;
      return trigger && !menu.contains(trigger) ? rowOf(trigger) : null;
    }
    return row?.closest('.dialkit-root') ? row : null;
  };

  const describe = (row: HTMLElement) => {
    const active = document.activeElement;
    const target = active instanceof HTMLElement && row.contains(active)
      ? active
      : row.matches(FOCUSABLE) ? row : row.querySelector<HTMLElement>(FOCUSABLE);
    if (!target) return;
    described = target;
    const ids = target.getAttribute('aria-describedby');
    target.setAttribute('aria-describedby', ids ? `${ids} ${tooltip.id}` : tooltip.id);
  };

  const undescribe = () => {
    if (!described) return;
    const ids = described.getAttribute('aria-describedby')?.split(' ').filter((id) => id !== tooltip.id).join(' ');
    if (ids) described.setAttribute('aria-describedby', ids);
    else described.removeAttribute('aria-describedby');
    described = null;
  };

  const place = () => {
    if (!shown) return;
    if (!shown.isConnected || !layer.parentElement) return hide();
    // In the top layer, the layer leaves behind the transforms around the
    // panel, such as a zoom: it takes their scale back, from its corner, so
    // the hint and the dim scale with the panel. Places below are measured
    // on screen and divided by it.
    const scale = topLayer ? scaleOf(area ?? shown) : { x: 1, y: 1 };
    layer.style.transform = scale.x === 1 && scale.y === 1 ? '' : `scale(${scale.x}, ${scale.y})`;
    // The layer sits at the window's corner, unless an ancestor's transform
    // moves it; places count from it.
    const origin = layer.getBoundingClientRect();
    const box = shown.getBoundingClientRect();
    const size = { width: tooltip.offsetWidth * scale.x, height: tooltip.offsetHeight * scale.y };
    const viewport = { width: window.innerWidth, height: window.innerHeight };
    const side = hintSideOf(shown);
    if (side) {
      // Beside its element, on the side the element names.
      const { left, top } = getHintSidePosition(box, origin, size, viewport, side);
      tooltip.style.translate = `${left / scale.x}px ${top / scale.y}px`;
      tooltip.removeAttribute('data-below');
    } else {
      const { left, y, above } = getHintPosition(
        { left: shown.closest(ALIGN)?.getBoundingClientRect().left ?? box.left, top: box.top, bottom: box.bottom },
        origin,
        size,
        viewport
      );
      // translate, not transform: the hint's scale (theme.css) then applies
      // around its own corner rather than the layer's.
      const x = left / scale.x;
      const top = y / scale.y;
      tooltip.style.translate = above ? `${x}px calc(${top}px - 100%)` : `${x}px ${top}px`;
      tooltip.toggleAttribute('data-below', !above);
    }
    if (!area) return;
    const outer = area.getBoundingClientRect();
    Object.assign(dim.style, {
      left: `${(outer.left - origin.left) / scale.x}px`,
      top: `${(outer.top - origin.top) / scale.y}px`,
      width: `${outer.width / scale.x}px`,
      height: `${outer.height / scale.y}px`,
      borderRadius: `${radiusOf(area)}px`,
    });
    Object.assign(hole.style, {
      transform: `translate(${(box.left - outer.left) / scale.x}px, ${(box.top - outer.top) / scale.y}px)`,
      width: `${box.width / scale.x}px`,
      height: `${box.height / scale.y}px`,
      // A row can be square while the control in it is rounded: then the
      // controls' radius.
      borderRadius: `${radiusOf(shown) || radiusOf(shown, '--dial-radius')}px`,
    });
  };

  const settleDim = () => {
    clearTimeout(fading);
    fading = undefined;
    dim.removeAttribute('data-leaving');
  };

  const show = (row: HTMLElement, text = row.dataset.hint) => {
    if (!text) return;
    if (hosted && hosted.row !== row) hosted = null;
    settleDim();
    if (row !== shown) {
      shown?.removeAttribute('data-hint-shown');
      undescribe();
      const root = row.closest<HTMLElement>('.dialkit-root')!;
      if (layer.parentElement !== root) {
        // A hint opens fresh in another root, rather than sliding across.
        tooltip.removeAttribute('data-open');
        dim.removeAttribute('data-open');
        root.append(layer);
        raise();
      }
      const next = areaOf(row);
      if (next !== area) {
        // The dim of another area opens fresh: its hole does not slide in.
        area?.removeAttribute('data-hinting');
        dim.removeAttribute('data-open');
      }
      area = next;
      shown = row;
      row.setAttribute('data-hint-shown', '');
      // A hint on a side fades in place: its mark is set before it is
      // placed, so the move to it does not glide (theme.css). It stays
      // after the hint hides, so the hint fades out where it was.
      const side = hintSideOf(row);
      if (side) tooltip.dataset.side = side;
      else delete tooltip.dataset.side;
      describe(row);
      observer.disconnect();
      mutations.disconnect();
      mutations.observe(row, { attributes: true, attributeFilter: ['data-hint'] });
      // The row also moves when its folders or the panel box resize.
      for (const box of [row, row.closest('.dialkit-folder-root') ?? root, row.closest('.dialkit-panel-inner'), area]) {
        if (box) observer.observe(box);
      }
    }
    tooltip.textContent = text;
    place();
    // Commit the places first so an opening hint and dim do not slide in.
    if (!tooltip.hasAttribute('data-open')) {
      tooltip.getBoundingClientRect();
      tooltip.setAttribute('data-open', '');
    }
    if (area && !dim.hasAttribute('data-open')) {
      hole.getBoundingClientRect();
      dim.setAttribute('data-open', '');
    }
    area?.setAttribute('data-hinting', '');
    // A host's hint shows without the key, so it does not fold the tip away.
    if (!hosted) hinted = true;
  };

  const hide = () => {
    hosted = null;
    if (!shown) return;
    shown.removeAttribute('data-hint-shown');
    undescribe();
    observer.disconnect();
    mutations.disconnect();
    tooltip.removeAttribute('data-open');
    if (dim.hasAttribute('data-open')) {
      // The dim fades out where it is (theme.css).
      dim.removeAttribute('data-open');
      dim.setAttribute('data-leaving', '');
      fading = setTimeout(settleDim, FADE_MS);
    }
    area?.removeAttribute('data-hinting');
    shown = null;
    area = null;
  };

  const release = () => {
    if (!held) return;
    held = false;
    hide();
    // The tip folds away once the key that showed a hint is released.
    if (hinted) HintStore.markTipSeen();
    hinted = false;
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (held || !isHintKey(event)) return;
    held = true;
    const row = (hovered?.isConnected ? hovered : null) ?? rowOf(document.activeElement);
    if (row) show(row);
  };

  const handleKeyUp = (event: KeyboardEvent) => {
    if (event.key?.toLowerCase() === HintStore.getKey()) release();
  };

  // While the key is held, a hint stays in the gaps between rows and goes
  // when the pointer leaves the panel.
  const handlePointerOver = (event: PointerEvent) => {
    hovered = rowOf(event.target);
    if (!held) return;
    if (hovered) show(hovered);
    else if (!(event.target instanceof Node && shown && (shown.closest('.dialkit-panel') ?? area)?.contains(event.target))) hide();
  };

  const handlePointerOut = (event: PointerEvent) => {
    if (event.relatedTarget) return;
    hovered = null;
    hide();
  };

  const handleFocusIn = (event: FocusEvent) => {
    const row = rowOf(event.target);
    if (held && row) show(row);
  };

  // A picker or menu that opens goes above the hint: raise the hint again.
  // A popover's toggle event does not bubble, so it is caught on the way down.
  const handleToggle = (event: Event) => {
    if (event.target !== layer && (event as ToggleEvent).newState === 'open' && layer.matches(':popover-open')) raise();
  };

  const handleVisibilityChange = () => {
    if (document.visibilityState === 'hidden') release();
  };

  const detachDisplay = HintStore.attachDisplay({
    show(row, text) {
      if (!row.isConnected || !row.closest('.dialkit-root')) return;
      hosted = { row, text };
      show(row, text);
    },
    hide(row) {
      if (!row || shown === row) hide();
    },
  });

  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('keyup', handleKeyUp);
  window.addEventListener('blur', release);
  window.addEventListener('resize', place);
  document.addEventListener('visibilitychange', handleVisibilityChange);
  document.addEventListener('pointerover', handlePointerOver);
  document.addEventListener('pointerout', handlePointerOut);
  document.addEventListener('focusin', handleFocusIn);
  document.addEventListener('scroll', place, { capture: true, passive: true });
  if (topLayer) document.addEventListener('toggle', handleToggle, true);

  return () => {
    detachDisplay();
    release();
    hide();
    settleDim();
    window.removeEventListener('keydown', handleKeyDown);
    window.removeEventListener('keyup', handleKeyUp);
    window.removeEventListener('blur', release);
    window.removeEventListener('resize', place);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    document.removeEventListener('pointerover', handlePointerOver);
    document.removeEventListener('pointerout', handlePointerOut);
    document.removeEventListener('focusin', handleFocusIn);
    document.removeEventListener('scroll', place, { capture: true });
    document.removeEventListener('toggle', handleToggle, true);
    observer.disconnect();
    mutations.disconnect();
    layer.remove();
  };
}
